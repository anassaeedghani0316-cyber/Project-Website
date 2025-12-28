import React, { useEffect, useRef, useState } from "react";
const ProductManagementApp = () => {
  // ---- STATE ----
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({
    defaultStockLimit: 5,
    enableOutOfStockWarnings: true,
    enableLowStockWarnings: true,
  });

  const [bulkUploadData, setBulkUploadData] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Product modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    category: "",
    description: "",
    price: "",
    stock: "",
    stockLimit: "",
    enableDiscount: false,
    discountType: "percentage",
    discountValue: "",
    image: defaultImageSvg(),
  });
  const [productFormErrors, setProductFormErrors] = useState({});

  // Bulk upload modal state
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkFile, setBulkFile] = useState(null);
  const [bulkTemplateVisible, setBulkTemplateVisible] = useState(false);

  // Settings modal state
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Delete modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteProductId, setDeleteProductId] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Loading overlay
  const [loading, setLoading] = useState(false);

  // Refs for file inputs
  const productImageInputRef = useRef(null);
  const bulkFileInputRef = useRef(null);

  // ---- HELPER: DEFAULT IMAGES ----
  function defaultImageSvg() {
    // same base64 SVG used in original code (for single product)
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23ccc' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'%3E%3C/circle%3E%3Cpolyline points='21 15 16 10 5 21'%3E%3C/polyline%3E%3C/svg%3E`;
  }

  function defaultBulkImageSvg() {
    // default image for bulk-uploaded products
    return `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%235D5CDE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"%3E%3Crect x="2" y="2" width="20" height="20" rx="2" ry="2"%3E%3C/rect%3E%3Cline x1="12" y1="8" x2="12" y2="16"%3E%3C/line%3E%3Cline x1="8" y1="12" x2="16" y2="12"%3E%3C/line%3E%3C/svg%3E`;
  }

  // ---- DARK MODE (same logic as original, but in React) ----
  useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.classList.add("dark");
    }

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (event) => {
      if (event.matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // ---- TOASTS ----
  const showToast = (message, type = "info", duration = 3000) => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type };
    setToasts((prev) => [...prev, toast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ---- INITIALIZATION (sample products if needed) ----
  useEffect(() => {
    // Original initializeSampleProducts() only called renderProducts(); leaving empty list is fine
    setProducts([]);
  }, []);

  // ---- VALIDATION ----
  const validateProductForm = () => {
    const errors = {};
    if (!productForm.name.trim()) errors.name = "Please enter a product name";
    if (!productForm.category.trim()) errors.category = "Please select a category";
    if (productForm.price === "" || isNaN(productForm.price) || Number(productForm.price) < 0) {
      errors.price = "Please enter a valid price";
    }
    if (productForm.stock === "" || isNaN(productForm.stock) || Number(productForm.stock) < 0) {
      errors.stock = "Please enter a valid stock quantity";
    }

    if (productForm.enableDiscount) {
      if (
        productForm.discountValue === "" ||
        isNaN(productForm.discountValue) ||
        Number(productForm.discountValue) < 0
      ) {
        errors.discountValue = "Please enter a valid discount value";
      }
    }

    setProductFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ---- PRODUCT LIST FILTERING ----
  const filteredProducts = products.filter((p) => {
    const term = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      (p.description && p.description.toLowerCase().includes(term))
    );
  });

  // ---- PRODUCT MODAL HANDLERS ----
  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm({
      id: "",
      name: "",
      category: "",
      description: "",
      price: "",
      stock: "",
      stockLimit: settings.defaultStockLimit.toString(),
      enableDiscount: false,
      discountType: "percentage",
      discountValue: "",
      image: defaultImageSvg(),
    });
    setProductFormErrors({});
    if (productImageInputRef.current) {
      productImageInputRef.current.value = "";
    }
    setShowProductModal(true);
  };

  const openEditProductModal = (id) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setEditingProductId(id);

    const enableDiscount = product.discountType !== "none" && product.discountValue > 0;

    setProductForm({
      id: product.id.toString(),
      name: product.name,
      category: product.category,
      description: product.description || "",
      price: product.price.toString(),
      stock: product.stock.toString(),
      stockLimit: product.stockLimit != null ? product.stockLimit.toString() : settings.defaultStockLimit.toString(),
      enableDiscount,
      discountType: enableDiscount ? product.discountType : "percentage",
      discountValue: enableDiscount ? product.discountValue.toString() : "",
      image: product.image || defaultImageSvg(),
    });
    setProductFormErrors({});
    if (productImageInputRef.current) {
      productImageInputRef.current.value = "";
    }
    setShowProductModal(true);
  };

  const handleProductInputChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (id === "enable-discount") {
      setProductForm((prev) => ({ ...prev, enableDiscount: checked }));
      setProductFormErrors((prev) => ({ ...prev, discountValue: undefined }));
    } else if (id === "product-price" || id === "product-stock" || id === "product-stock-limit" || id === "discount-value") {
      // store exactly as input, parse later
      setProductForm((prev) => ({ ...prev, [fieldMap(id)]: value }));
    } else if (id === "discount-type") {
      setProductForm((prev) => ({ ...prev, discountType: value }));
    } else if (id === "product-name") {
      setProductForm((prev) => ({ ...prev, name: value }));
    } else if (id === "product-category") {
      setProductForm((prev) => ({ ...prev, category: value }));
    } else if (id === "product-description") {
      setProductForm((prev) => ({ ...prev, description: value }));
    }
  };

  const fieldMap = (id) => {
    switch (id) {
      case "product-price":
        return "price";
      case "product-stock":
        return "stock";
      case "product-stock-limit":
        return "stockLimit";
      case "discount-value":
        return "discountValue";
      default:
        return id;
    }
  };

  const handleProductImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setProductForm((prev) => ({ ...prev, image: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = () => {
    if (!validateProductForm()) {
      showToast("Please fill in all required fields correctly", "error");
      return;
    }

    const {
      id,
      name,
      category,
      description,
      price,
      stock,
      stockLimit,
      enableDiscount,
      discountType,
      discountValue,
      image,
    } = productForm;

    const priceNum = parseFloat(price) || 0;
    const stockNum = parseInt(stock, 10) || 0;
    const stockLimitNum =
      stockLimit === "" ? settings.defaultStockLimit : parseInt(stockLimit, 10) || settings.defaultStockLimit;

    let finalDiscountType = "none";
    let finalDiscountValue = 0;

    if (enableDiscount) {
      finalDiscountType = discountType;
      finalDiscountValue = parseFloat(discountValue) || 0;
    }

    setLoading(true);

    setTimeout(() => {
      setProducts((prev) => {
        if (id) {
          // update
          const productId = parseInt(id, 10);
          return prev.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  name,
                  category,
                  description,
                  price: priceNum,
                  stock: stockNum,
                  stockLimit: stockLimitNum,
                  discountType: finalDiscountType,
                  discountValue: finalDiscountValue,
                  image,
                }
              : p
          );
        } else {
          // create
          const newId = prev.length > 0 ? Math.max(...prev.map((p) => p.id)) + 1 : 1;
          const newProduct = {
            id: newId,
            name,
            category,
            description,
            price: priceNum,
            stock: stockNum,
            stockLimit: stockLimitNum,
            discountType: finalDiscountType,
            discountValue: finalDiscountValue,
            image,
          };
          return [...prev, newProduct];
        }
      });

      setLoading(false);
      setShowProductModal(false);
      setEditingProductId(null);
      setProductForm({
        id: "",
        name: "",
        category: "",
        description: "",
        price: "",
        stock: "",
        stockLimit: settings.defaultStockLimit.toString(),
        enableDiscount: false,
        discountType: "percentage",
        discountValue: "",
        image: defaultImageSvg(),
      });

      showToast(
        `Product "${productForm.name}" ${id ? "updated" : "added"} successfully`,
        "success"
      );
    }, 300); // simulate async
  };

  // ---- DELETE PRODUCT ----
  const openDeleteConfirmation = (id) => {
    setDeleteProductId(id);
    setShowDeleteModal(true);
  };

  const confirmDeleteProduct = () => {
    if (deleteProductId == null) return;
    const product = products.find((p) => p.id === deleteProductId);
    const name = product ? product.name : "";
    setProducts((prev) => prev.filter((p) => p.id !== deleteProductId));
    setShowDeleteModal(false);
    setDeleteProductId(null);
    showToast(`Product "${name}" deleted successfully`, "success");
  };

  // ---- SETTINGS ----
  const saveSettings = () => {
    setSettings((prev) => ({
      ...prev,
      defaultStockLimit:
        parseInt(document.getElementById("default-stock-limit-input").value, 10) || 5,
      enableOutOfStockWarnings:
        document.getElementById("enable-out-of-stock-warnings-input").checked,
      enableLowStockWarnings:
        document.getElementById("enable-low-stock-warnings-input").checked,
    }));
    setShowSettingsModal(false);
    showToast("Settings saved successfully", "success");
  };

  // ---- CSV TEMPLATE ----
  const csvTemplateHeaders = [
    "name",
    "category",
    "description",
    "price",
    "stock",
    "stockLimit",
    "discountType",
    "discountValue",
  ];
  const csvTemplateSample = [
    "Smartphone X,Electronics,Latest smartphone with high-end features,999.99,15,5,percentage,10",
    "Laptop Pro,Electronics,Powerful laptop for professionals,1299.99,8,5,none,0",
    "Wireless Headphones,Electronics,Noise-cancelling wireless headphones,199.99,3,5,fixed,30",
  ];
  const csvTemplateText = [csvTemplateHeaders.join(","), ...csvTemplateSample].join("\n");

  const toggleCsvTemplate = () => {
    setBulkTemplateVisible((v) => !v);
  };

  // ---- CSV PARSING ----
  const parseCSVLine = (line) => {
    const values = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"' && (i === 0 || line[i - 1] !== "\\")) {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    return values;
  };

  const [bulkPreviewHeaders, setBulkPreviewHeaders] = useState([]);
  const [bulkPreviewRows, setBulkPreviewRows] = useState([]);
  const [bulkSummary, setBulkSummary] = useState("");

  const handleBulkFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setBulkFile(file || null);
    if (!file) {
      setBulkUploadData(null);
      setBulkPreviewHeaders([]);
      setBulkPreviewRows([]);
      setBulkSummary("");
      return;
    }
    setLoading(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const csvData = ev.target.result;
        const lines = csvData.split("\n").map((l) => l.replace(/\r$/, ""));
        if (lines.length < 2) {
          throw new Error("CSV file is empty or invalid");
        }
        const headers = lines[0].split(",").map((h) => h.trim());
        const requiredHeaders = ["name", "category", "price", "stock"];
        const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h));
        if (missingHeaders.length > 0) {
          throw new Error(`Missing required headers: ${missingHeaders.join(", ")}`);
        }
        const productsFromCsv = [];
        const errors = [];
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          try {
            const values = parseCSVLine(line);
            if (values.length < requiredHeaders.length) {
              errors.push(`Line ${i + 1}: Not enough values`);
              continue;
            }
            const product = {};
            headers.forEach((header, idx) => {
              if (idx < values.length) {
                if (["price", "stock", "stockLimit", "discountValue"].includes(header)) {
                  product[header] = parseFloat(values[idx]) || 0;
                } else {
                  product[header] = values[idx];
                }
              }
            });

            if (!product.stockLimit) product.stockLimit = settings.defaultStockLimit;
            if (!product.discountType) product.discountType = "none";
            if (!product.discountValue) product.discountValue = 0;
            product.image = defaultBulkImageSvg();
            productsFromCsv.push(product);
          } catch (err) {
            errors.push(`Line ${i + 1}: ${err.message}`);
          }
        }

        if (errors.length > 0) {
          const summary = errors.slice(0, 3).join("<br>");
          const additional =
            errors.length > 3 ? ` and ${errors.length - 3} more errors` : "";
          showToast(`CSV parsing issues:<br>${summary}${additional}`, "warning", 5000);
          if (productsFromCsv.length === 0) {
            throw new Error("No valid products found in CSV");
          }
        }

        setBulkUploadData(productsFromCsv);
        setBulkPreviewHeaders(headers);
        const previewLimit = Math.min(5, productsFromCsv.length);
        const previewRows = productsFromCsv.slice(0, previewLimit).map((product) =>
          headers.map((h) => (product[h] !== undefined ? product[h] : ""))
        );
        setBulkPreviewRows(previewRows);
        setBulkSummary(
          `Found ${productsFromCsv.length} products. First ${previewLimit} shown in preview.`
        );
      } catch (err) {
        console.error(err);
        showToast(`Error processing CSV file: ${err.message}`, "error");
        setBulkFile(null);
        if (bulkFileInputRef.current) bulkFileInputRef.current.value = "";
        setBulkUploadData(null);
        setBulkPreviewHeaders([]);
        setBulkPreviewRows([]);
        setBulkSummary("");
      } finally {
        setLoading(false);
      }
    };
    reader.onerror = () => {
      setLoading(false);
      showToast("Failed to read the file", "error");
    };
    reader.readAsText(file);
  };

  const confirmBulkUpload = () => {
    if (!bulkUploadData || bulkUploadData.length === 0) return;
    setLoading(true);

    setProducts((prev) => {
      let maxId = prev.length > 0 ? Math.max(...prev.map((p) => p.id)) : 0;
      const newProducts = bulkUploadData.map((product) => ({
        ...product,
        id: ++maxId,
      }));
      return [...prev, ...newProducts];
    });

    const count = bulkUploadData.length;
    setBulkUploadData(null);
    setBulkFile(null);
    if (bulkFileInputRef.current) bulkFileInputRef.current.value = "";
    setBulkPreviewHeaders([]);
    setBulkPreviewRows([]);
    setBulkSummary("");
    setShowBulkModal(false);

    setTimeout(() => {
      setLoading(false);
      showToast(`Successfully imported ${count} products`, "success");
    }, 300);
  };

  // ---- UI HELPERS ----
  const computePriceInfo = (product) => {
    let finalPrice = product.price;
    let discountBadge = "";
    if (product.discountType === "percentage" && product.discountValue > 0) {
      finalPrice = product.price * (1 - product.discountValue / 100);
      discountBadge = `${product.discountValue}% OFF`;
    } else if (product.discountType === "fixed" && product.discountValue > 0) {
      finalPrice = Math.max(0, product.price - product.discountValue);
      discountBadge = `$${product.discountValue} OFF`;
    }
    return { finalPrice, discountBadge };
  };

  const computeStockStatus = (product) => {
    if (product.stock === 0 && settings.enableOutOfStockWarnings) {
      return { label: "Out of Stock", className: "badge out-of-stock" };
    }
    if (
      product.stock <= product.stockLimit &&
      settings.enableLowStockWarnings
    ) {
      return { label: "Low Stock", className: "badge low-stock" };
    }
    return null;
  };

  const goBack = () => {
    window.history.back();
  };

  // ---- RENDER ----
  return (
    <>
      {/* Bootstrap CSS & Icons from CDN */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
      />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css"
      />

      <style>{globalStyles}</style>

      <div className="container-fluid py-3">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <button className="btn btn-secondary me-3" onClick={goBack}>
                    <i className="bi bi-arrow-left" /> Back
                  </button>
                  <h4 className="mb-0">Product Management System</h4>
                </div>
                <div className="d-flex gap-2">
                  <button
                    id="add-product-btn"
                    className="btn btn-primary"
                    onClick={openAddProductModal}
                  >
                    <i className="bi bi-plus-lg" /> Add Product
                  </button>
                  <button
                    id="bulk-upload-btn"
                    className="btn btn-outline-primary"
                    onClick={() => setShowBulkModal(true)}
                  >
                    <i className="bi bi-upload" /> Bulk Upload
                  </button>
                  <button
                    id="settings-btn"
                    className="btn btn-outline-primary"
                    onClick={() => setShowSettingsModal(true)}
                  >
                    <i className="bi bi-gear" /> Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products table */}
        <div className="row">
          <div className="col-12 mb-4">
            <div className="card">
              <div className="card-header">
                <ul
                  className="nav nav-tabs card-header-tabs"
                  id="product-tabs"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="all-tab"
                      type="button"
                    >
                      All Products
                    </button>
                  </li>
                </ul>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <input
                    type="text"
                    id="search-products"
                    className="form-control"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="tab-content" id="product-tabs-content">
                  <div
                    className="tab-pane fade show active"
                    id="all-products"
                    role="tabpanel"
                  >
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th width="5%">#</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th width="100">Actions</th>
                          </tr>
                        </thead>
                        <tbody id="product-list">
                          {filteredProducts.map((product, index) => {
                            const { finalPrice, discountBadge } =
                              computePriceInfo(product);
                            const stockStatus = computeStockStatus(product);

                            return (
                              <tr key={product.id} className="fade-in">
                                <td>{index + 1}</td>
                                <td>
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="product-image rounded"
                                  />
                                </td>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>
                                  {discountBadge ? (
                                    <>
                                      <span className="text-decoration-line-through">
                                        ${product.price.toFixed(2)}
                                      </span>
                                      <br />
                                      <span className="fw-bold">
                                        ${finalPrice.toFixed(2)}
                                      </span>{" "}
                                      <span className="badge discount">
                                        {discountBadge}
                                      </span>
                                    </>
                                  ) : (
                                    <>${finalPrice.toFixed(2)}</>
                                  )}
                                </td>
                                <td>{product.stock}</td>
                                <td>
                                  {stockStatus && (
                                    <span className={stockStatus.className}>
                                      {stockStatus.label}
                                    </span>
                                  )}
                                </td>
                                <td>
                                  <span
                                    className="edit-btn"
                                    onClick={() =>
                                      openEditProductModal(product.id)
                                    }
                                  >
                                    <i className="bi bi-pencil" />
                                  </span>
                                  <span
                                    className="delete-btn"
                                    onClick={() =>
                                      openDeleteConfirmation(product.id)
                                    }
                                  >
                                    <i className="bi bi-trash" />
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {filteredProducts.length === 0 && (
                      <div
                        id="no-products-message"
                        className="text-center py-4"
                      >
                        <p className="mb-2">No products found</p>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={openAddProductModal}
                        >
                          <i className="bi bi-plus-lg" /> Add Your First Product
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {showProductModal && (
        <div className="modal-backdrop-custom">
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="product-modal-label">
                    {editingProductId ? "Edit Product" : "Add New Product"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowProductModal(false)}
                    aria-label="Close"
                  />
                </div>
                <div className="modal-body">
                  <form id="product-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="hidden" id="product-id" value={productForm.id} readOnly />
                    <div className="row mb-3">
                      <div className="col-md-8">
                        <div className="mb-3">
                          <label htmlFor="product-name" className="form-label">
                            Product Name
                          </label>
                          <input
                            type="text"
                            className={
                              "form-control" +
                              (productFormErrors.name ? " is-invalid" : "")
                            }
                            id="product-name"
                            value={productForm.name}
                            onChange={handleProductInputChange}
                          />
                          {productFormErrors.name && (
                            <div className="invalid-feedback">
                              {productFormErrors.name}
                            </div>
                          )}
                        </div>
                        <div className="mb-3">
                          <label
                            htmlFor="product-category"
                            className="form-label"
                          >
                            Category
                          </label>
                          <select
                            className={
                              "form-select" +
                              (productFormErrors.category ? " is-invalid" : "")
                            }
                            id="product-category"
                            value={productForm.category}
                            onChange={handleProductInputChange}
                          >
                            <option value="">Select Category</option>
                            <option value="Rolls Products">Rolls Products</option>
                            <option value="Samosas Products">
                              Samosas Products
                            </option>
                            <option value="Kababs Products">
                              Kababs Products
                            </option>
                            <option value="Others Products">
                              Others Products
                            </option>
                          </select>
                          {productFormErrors.category && (
                            <div className="invalid-feedback">
                              {productFormErrors.category}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="mb-3 text-center">
                          <label className="form-label">Product Image</label>
                          <div
                            className="d-flex justify-content-center align-items-center mb-2"
                            style={{
                              height: "120px",
                              border: "1px dashed #ccc",
                            }}
                          >
                            <img
                              id="product-image-preview"
                              src={productForm.image}
                              alt="Product"
                              style={{ maxWidth: "100%", maxHeight: "100%" }}
                            />
                          </div>
                          <input
                            type="file"
                            className="form-control"
                            id="product-image"
                            accept="image/*"
                            ref={productImageInputRef}
                            onChange={handleProductImageChange}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="product-description"
                        className="form-label"
                      >
                        Description
                      </label>
                      <textarea
                        className="form-control"
                        id="product-description"
                        rows="3"
                        value={productForm.description}
                        onChange={handleProductInputChange}
                      />
                    </div>

                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label
                          htmlFor="product-price"
                          className="form-label"
                        >
                          Price ($)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          className={
                            "form-control" +
                            (productFormErrors.price ? " is-invalid" : "")
                          }
                          id="product-price"
                          value={productForm.price}
                          onChange={handleProductInputChange}
                        />
                        {productFormErrors.price && (
                          <div className="invalid-feedback">
                            {productFormErrors.price}
                          </div>
                        )}
                      </div>
                      <div className="col-md-6">
                        <label
                          htmlFor="product-stock"
                          className="form-label"
                        >
                          Stock
                        </label>
                        <input
                          type="number"
                          min="0"
                          className={
                            "form-control" +
                            (productFormErrors.stock ? " is-invalid" : "")
                          }
                          id="product-stock"
                          value={productForm.stock}
                          onChange={handleProductInputChange}
                        />
                        {productFormErrors.stock && (
                          <div className="invalid-feedback">
                            {productFormErrors.stock}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="product-stock-limit"
                        className="form-label"
                      >
                        Low Stock Threshold
                      </label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        id="product-stock-limit"
                        value={productForm.stockLimit}
                        onChange={handleProductInputChange}
                      />
                      <div className="form-text">
                        Set the quantity at which a low stock warning will
                        appear.
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="enable-discount"
                          checked={productForm.enableDiscount}
                          onChange={handleProductInputChange}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="enable-discount"
                        >
                          Enable Discount
                        </label>
                      </div>
                    </div>

                    {productForm.enableDiscount && (
                      <div
                        id="discount-options"
                        className="row mb-3"
                      >
                        <div className="col-md-6">
                          <label
                            htmlFor="discount-type"
                            className="form-label"
                          >
                            Discount Type
                          </label>
                          <select
                            className="form-select"
                            id="discount-type"
                            value={productForm.discountType}
                            onChange={handleProductInputChange}
                          >
                            <option value="percentage">Percentage (%)</option>
                            <option value="fixed">Fixed Amount ($)</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label
                            htmlFor="discount-value"
                            className="form-label"
                          >
                            Discount Value
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            className={
                              "form-control" +
                              (productFormErrors.discountValue
                                ? " is-invalid"
                                : "")
                            }
                            id="discount-value"
                            value={productForm.discountValue}
                            onChange={handleProductInputChange}
                          />
                          {productFormErrors.discountValue && (
                            <div className="invalid-feedback">
                              {productFormErrors.discountValue}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </form>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowProductModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={saveProduct}
                  >
                    Save Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Upload Modal */}
      {showBulkModal && (
        <div className="modal-backdrop-custom">
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Bulk Upload Products</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setShowBulkModal(false)}
                  />
                </div>
                <div className="modal-body">
                  <p>Upload multiple products using a CSV file.</p>
                  <p>Required columns: name, category, price, stock</p>
                  <p>
                    Optional columns: description, stockLimit, discountType,
                    discountValue
                  </p>

                  <div className="mb-3">
                    <label
                      htmlFor="bulk-upload-file"
                      className="form-label"
                    >
                      Select CSV File
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      id="bulk-upload-file"
                      accept=".csv"
                      ref={bulkFileInputRef}
                      onChange={handleBulkFileChange}
                    />
                  </div>

                  <div className="mb-3">
                    <button
                      type="button"
                      id="show-template"
                      className="btn btn-sm btn-outline-primary"
                      onClick={toggleCsvTemplate}
                    >
                      <i className="bi bi-eye" /> Show CSV Template
                    </button>
                  </div>

                  {bulkTemplateVisible && (
                    <div id="csv-preview-container">
                      <pre style={{ whiteSpace: "pre-wrap" }}>
                        {csvTemplateText}
                      </pre>
                    </div>
                  )}

                  {bulkPreviewHeaders.length > 0 && (
                    <div id="bulk-upload-preview" className="mt-3">
                      <h6>Preview:</h6>
                      <div className="table-responsive">
                        <table className="table table-sm">
                          <thead>
                            <tr>
                              {bulkPreviewHeaders.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {bulkPreviewRows.map((row, idx) => (
                              <tr key={idx}>
                                {row.map((val, i) => (
                                  <td key={i}>{String(val)}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div
                        className="alert alert-info"
                        id="bulk-upload-summary"
                      >
                        {bulkSummary}
                      </div>
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowBulkModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={confirmBulkUpload}
                    disabled={!bulkUploadData || bulkUploadData.length === 0}
                  >
                    Upload Products
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="modal-backdrop-custom">
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">System Settings</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setShowSettingsModal(false)}
                  />
                </div>
                <div className="modal-body">
                  <form id="settings-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                      <label
                        htmlFor="default-stock-limit"
                        className="form-label"
                      >
                        Default Low Stock Threshold
                      </label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        id="default-stock-limit-input"
                        defaultValue={settings.defaultStockLimit}
                      />
                      <div className="form-text">
                        This threshold will be applied to new products if not
                        specified.
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="enable-out-of-stock-warnings-input"
                          defaultChecked={settings.enableOutOfStockWarnings}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="enable-out-of-stock-warnings-input"
                        >
                          Enable out-of-stock warnings
                        </label>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="enable-low-stock-warnings-input"
                          defaultChecked={settings.enableLowStockWarnings}
                        />
                        <label
                          className="form-check-label"
                          htmlFor="enable-low-stock-warnings-input"
                        >
                          Enable low stock warnings
                        </label>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowSettingsModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={saveSettings}
                  >
                    Save Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-backdrop-custom">
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirm Delete</h5>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setShowDeleteModal(false)}
                  />
                </div>
                <div className="modal-body">
                  <p>Are you sure you want to delete this product?</p>
                  <p id="delete-product-name" className="fw-bold">
                    {(() => {
                      const p = products.find((x) => x.id === deleteProductId);
                      return p ? p.name : "";
                    })()}
                  </p>
                  <p>This action cannot be undone.</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={confirmDeleteProduct}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast ${t.type}`}
            style={{ opacity: 1 }}
          >
            <div className="toast-header d-flex justify-content-between align-items-center p-3">
              <strong>
                {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
              </strong>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => removeToast(t.id)}
              />
            </div>
            <div
              className="toast-body p-3"
              dangerouslySetInnerHTML={{ __html: t.message }}
            />
          </div>
        ))}
      </div>

      {/* Loading overlay */}
      {loading && (
        <div id="loading-overlay" className="loading-overlay">
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
    </>
  );
};

// CSS from your original HTML, adapted slightly for React modals/backdrop
const globalStyles = `
:root {
    --primary-color: #5D5CDE;
    --primary-hover: #4a49b3;
    --light-bg: #FFFFFF;
    --dark-bg: #181818;
    --light-text: #212529;
    --dark-text: #E5E5E5;
    --light-card: #F8F9FA;
    --dark-card: #252525;
    --light-input: #FFFFFF;
    --dark-input: #2D2D2D;
    --light-border: #DEE2E6;
    --dark-border: #444444;
}
body {
    background-color: var(--light-bg);
    color: var(--light-text);
    transition: background-color 0.3s, color 0.3s;
}
.dark body {
    background-color: var(--dark-bg);
    color: var(--dark-text);
}
.card {
    background-color: var(--light-card);
    border-color: var(--light-border);
    transition: background-color 0.3s, border-color 0.3s;
}
.dark .card {
    background-color: var(--dark-card);
    border-color: var(--dark-border);
}
p.mb-2 {
    color: var(--light-text);
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 10px;
    padding: 10px;
    background-color: var(--light-card);
    border: 1px solid var(--light-border);
    border-radius: 5px;
}
.dark p.mb-2 {
    color: var(--dark-text);
    background-color: var(--dark-card);
    border-color: var(--dark-border);
}
.form-control,
.form-select {
    background-color: var(--light-input);
    border-color: var(--light-border);
    color: var(--light-text);
    transition: background-color 0.3s, border-color 0.3s, color 0.3s;
}
.dark .form-control,
.dark .form-select {
    background-color: var(--dark-input);
    border-color: var(--dark-border);
    color: var(--dark-text);
}
.modal-content {
    background-color: var(--light-bg);
    color: var(--light-text);
    transition: background-color 0.3s, color 0.3s;
}
.dark .modal-content {
    background-color: var(--dark-bg);
    color: var(--dark-text);
}
.table {
    color: var(--light-text);
    transition: color 0.3s;
}
.dark .table {
    color: var(--dark-text);
}
.dark .table-striped tbody tr:nth-of-type(odd) {
    background-color: rgba(255, 255, 255, 0.05);
}
.badge.low-stock {
    background-color: #FFC107;
    color: #000;
}
.badge.out-of-stock {
    background-color: #DC3545;
    color: #fff;
}
.badge.discount {
    background-color: #28A745;
    color: #fff;
}
.form-text {
    color: var(--light-text);
    opacity: 0.7;
    font-size: 14px;
    margin-top: 5px;
    padding: 5px;
    border-radius: 4px;
}
.dark .form-text {
    color: var(--dark-text);
}
.btn-primary {
    background-color: var(--primary-color);
    border-color: var(--primary-color);
    color: white;
}
.btn-primary:hover {
    background-color: var(--primary-hover);
    border-color: var(--primary-hover);
}
.btn-outline-primary {
    color: var(--primary-color);
    border-color: var(--primary-color);
    background-color: transparent;
}
.btn-outline-primary:hover {
    background-color: var(--primary-color);
    border-color: var(--primary-color);
    color: white;
}
.btn-danger {
    background-color: #DC3545;
    border-color: #DC3545;
    color: white;
}
.btn-danger:hover {
    background-color: #bb2d3b;
    border-color: #b02a37;
}
.nav-tabs .nav-link.active {
    color: var(--primary-color);
    border-color: var(--light-border) var(--light-border) var(--light-bg);
}
.dark .nav-tabs .nav-link.active {
    color: var(--primary-color);
    border-color: var(--dark-border) var(--dark-border) var(--dark-bg);
    background-color: var(--dark-card);
}
.nav-tabs .nav-link {
    color: var(--light-text);
}
.dark .nav-tabs .nav-link {
    color: var(--dark-text);
}
#product-list .product-image {
    width: 50px;
    height: 50px;
    object-fit: cover;
}
.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1055;
    color: white;
}

/* Edit/Delete buttons */
td .edit-btn, td .delete-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin: 2px;
    padding: 6px 10px;
    border-radius: 4px;
    cursor: pointer;
    text-align: center;
    border: none;
    color: white;
    transition: all 0.2s ease;
}
td .edit-btn {
    background-color: var(--primary-color);
}
td .edit-btn:hover {
    background-color: var(--primary-hover);
}
td .delete-btn {
    background-color: #DC3545;
}
td .delete-btn:hover {
    background-color: #bb2d3b;
}
.bi-pencil, .bi-trash {
    font-size: 14px;
    color: white;
}
.btn {
    display: inline-block;
    font-weight: 400;
    text-align: center;
    vertical-align: middle;
    user-select: none;
    background-color: transparent;
    border: 1px solid transparent;
    padding: 0.375rem 0.75rem;
    font-size: 1rem;
    line-height: 1.5;
    border-radius: 0.25rem;
    transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}
.btn-secondary {
    color: #fff;
    background-color: #6c757d;
    border-color: #6c757d;
}
.btn-secondary:hover {
    background-color: #5a6268;
    border-color: #545b62;
}
.me-3 {
    margin-right: 1rem !important;
}
.bi {
    vertical-align: -0.125em;
    fill: currentColor;
}
.mb-0 {
    margin-bottom: 0 !important;
}
h4 {
    font-size: 24px;
    font-weight: bold;
    color: var(--light-text);
    font-family: Arial, sans-serif;
    text-align: left;
    padding: 10px 0;
    border-bottom: 2px solid var(--primary-color);
    text-decoration: none;
}
.dark h4 {
    color: var(--dark-text);
}
.cursor-pointer {
    cursor: pointer;
}
.form-label {
    font-weight: 500;
    color: var(--light-text);
}
.dark .form-label {
    color: var(--dark-text);
}
.toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1060;
}
.toast {
    background-color: var(--light-card);
    color: var(--light-text);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    overflow: hidden;
    margin-bottom: 10px;
    min-width: 280px;
    max-width: 350px;
    border-left: 4px solid var(--primary-color);
    animation: fadeInRight 0.3s ease-in-out;
}
@keyframes fadeInRight {
    from {
        opacity: 0;
        transform: translateX(20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
.toast.success {
    border-left-color: #28A745;
}
.toast.error {
    border-left-color: #DC3545;
}
.toast.warning {
    border-left-color: #FFC107;
}
.dark .toast {
    background-color: var(--dark-card);
    color: var(--dark-text);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
#csv-preview-container {
    background-color: #f8f9fa;
    padding: 1rem;
    border-radius: 0.375rem;
    font-family: monospace;
    white-space: pre;
    overflow-x: auto;
    font-size: 0.875rem;
    margin-bottom: 1rem;
}
.dark #csv-preview-container {
    background-color: #2a2a2a;
    color: var(--dark-text);
}
.is-invalid {
    border-color: #DC3545 !important;
}
.invalid-feedback {
    display: block;
    color: #DC3545;
    font-size: 80%;
    margin-top: 0.25rem;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.fade-in {
    animation: fadeIn 0.3s ease-in forwards;
}
@media (max-width: 768px) {
    .table-responsive {
        overflow-x: auto;
    }
    .card-header {
        flex-direction: column;
        align-items: flex-start !important;
    }
    .card-header .d-flex {
        margin-bottom: 1rem;
        width: 100%;
    }
    .card-header h4 {
        margin-bottom: 1rem;
    }
    .card-header .gap-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;
        margin-top: 0.5rem;
    }
}
@media (max-width: 576px) {
    .container-fluid {
        padding-left: 10px;
        padding-right: 10px;
    }
    .table th, .table td {
        padding: 0.5rem 0.25rem;
        font-size: 0.9rem;
    }
    .btn-sm {
        padding: 0.25rem 0.5rem;
        font-size: 0.75rem;
    }
    .card-header .gap-2 {
        grid-template-columns: 1fr;
        gap: 0.5rem !important;
    }
}

/* Simple custom backdrop for React modals */
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1050;
}
.modal.d-block {
  z-index: 1051;
}
`;

export default ProductManagementApp;