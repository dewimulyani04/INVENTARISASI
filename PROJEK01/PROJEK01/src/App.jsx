import { useState } from 'react'
import "./App.css";

// Komponen Header dengan props
function Header({ totalItems, totalCategories, lowStock }) {
  return (
    <div className="header-container">
      <h1 className="main-title">Inventaris Properti</h1>
      <p className="sub-title">Teater Kanvas</p>
      
      <div className="stats-bar">
        <StatItem label="Total Item" value={totalItems} />
        <StatItem label="Kategori" value={totalCategories} />
        <StatItem label="Stok Rendah" value={lowStock} />
      </div>
    </div>
  );
}

// Komponen StatItem dengan props
function StatItem({ label, value }) {
  return (
    <div className="stat-item">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

// Komponen FilterSection dengan props
function FilterSection({ categories, filterCategory, setFilterCategory, searchQuery, setSearchQuery }) {
  return (
    <div className="filter-section">
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Cari properti..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {categories.map(category => (
        <button
          key={category}
          className={`filter-btn ${filterCategory === category ? 'active' : ''}`}
          onClick={() => setFilterCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

// Komponen PropertyCard dengan props
function PropertyCard({ property, onEdit, onDelete }) {
  const getStockStatus = (jumlah) => {
    const qty = parseInt(jumlah);
    if (qty === 0) return 'empty';
    if (qty <= 3) return 'low';
    return 'available';
  };

  return (
    <div className="property-card">
      <div className="card-header">
        <h3 className="property-name">{property.nama}</h3>
        <span className="category-badge">{property.kategori}</span>
      </div>
      
      <div className="card-body">
        <PropertyInfo 
          label="Jumlah" 
          value={
            <span className={`stock-badge ${getStockStatus(property.jumlah)}`}>
              {property.jumlah} Unit
            </span>
          }
        />
        
        <PropertyInfo 
          label="Kondisi" 
          value={
            <span className={`condition-indicator ${property.kondisi.toLowerCase()}`}>
              {property.kondisi}
            </span>
          }
        />
        
        <PropertyInfo label="Lokasi" value={property.lokasi} />
        
        {property.keterangan && (
          <PropertyInfo label="Keterangan" value={property.keterangan} />
        )}
      </div>

      <div className="card-footer">
        <button 
          className="card-action-btn btn-edit"
          onClick={() => onEdit(property)}
        >
          Edit
        </button>
        <button 
          className="card-action-btn btn-delete"
          onClick={() => onDelete(property.id)}
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

// Komponen PropertyInfo dengan props
function PropertyInfo({ label, value }) {
  return (
    <div className="property-info">
      <span className="info-label">{label}</span>
      {typeof value === 'string' ? (
        <span className="info-value">{value}</span>
      ) : (
        value
      )}
    </div>
  );
}

// Komponen EmptyState dengan props
function EmptyState({ message, subMessage }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">🎭</div>
      <div className="empty-state-text">{message}</div>
      <div className="empty-state-subtext">{subMessage}</div>
    </div>
  );
}

// Komponen PropertyForm dengan props
function PropertyForm({ formData, setFormData, onSubmit, onCancel, isEditing }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div className="form-container">
      <h3 className="form-title">
        {isEditing ? "Edit Properti" : "Tambah Properti Baru"}
      </h3>
      <form onSubmit={onSubmit} className="property-form">
        <div className="form-row">
          <FormGroup
            label="Nama Properti"
            name="nama"
            type="text"
            value={formData.nama}
            onChange={handleInputChange}
            placeholder="Contoh: Pintu Kayu"
            required
          />

          <FormGroup
            label="Kategori"
            name="kategori"
            type="select"
            value={formData.kategori}
            onChange={handleInputChange}
            options={[
              "Set Panggung",
              "Furniture",
              "Dekorasi",
              "Lighting",
              "Properti",
              "Alat Musik",
              "Kostum",
              "Aksesoris"
            ]}
            required
          />
        </div>

        <div className="form-row">
          <FormGroup
            label="Jumlah"
            name="jumlah"
            type="number"
            value={formData.jumlah}
            onChange={handleInputChange}
            placeholder="0"
            min="0"
            required
          />

          <FormGroup
            label="Kondisi"
            name="kondisi"
            type="select"
            value={formData.kondisi}
            onChange={handleInputChange}
            options={["Baik", "Rusak", "Perbaikan"]}
            required
          />
        </div>

        <FormGroup
          label="Lokasi Penyimpanan"
          name="lokasi"
          type="text"
          value={formData.lokasi}
          onChange={handleInputChange}
          placeholder="Contoh: Gudang A, Ruang Teknis, dll"
          fullWidth
          required
        />

        <FormGroup
          label="Keterangan"
          name="keterangan"
          type="textarea"
          value={formData.keterangan}
          onChange={handleInputChange}
          placeholder="Deskripsi tambahan atau catatan khusus..."
          fullWidth
        />

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {isEditing ? "Update Data" : "Simpan Data"}
          </button>
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}

// Komponen FormGroup dengan props
function FormGroup({ label, name, type, value, onChange, placeholder, options, fullWidth, required, min }) {
  return (
    <div className={`form-group ${fullWidth ? 'full-width' : ''}`}>
      <label htmlFor={name}>{label} {required && '*'}</label>
      {type === 'select' ? (
        <select 
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
        >
          {options.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea 
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows="4"
        />
      ) : (
        <input 
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
        />
      )}
    </div>
  );
}

// Komponen utama App
function App() {
  // Array data properti awal
  const initialProperties = [
    { 
      id: 1, 
      nama: "Pintu Serbaguna", 
      kategori: "Set Panggung",
      jumlah: 5, 
      kondisi: "Baik",
      lokasi: "Gudang A",
      keterangan: "Pintu kayu dapat digunakan untuk berbagai set"
    },
    { 
      id: 2, 
      nama: "Kursi Kamandaka", 
      kategori: "Furniture",
      jumlah: 12, 
      kondisi: "Baik",
      lokasi: "Gudang B",
      keterangan: "Kursi tradisional untuk pementasan klasik"
    },
    { 
      id: 3, 
      nama: "Pintu Antik", 
      kategori: "Set Panggung",
      jumlah: 3, 
      kondisi: "Perbaikan",
      lokasi: "Gudang A",
      keterangan: "Pintu bergaya antik dengan ukiran"
    },
    { 
      id: 4, 
      nama: "Pohon Artifisial", 
      kategori: "Dekorasi",
      jumlah: 8, 
      kondisi: "Baik",
      lokasi: "Gudang C",
      keterangan: "Pohon tiruan untuk set outdoor"
    },
    { 
      id: 5, 
      nama: "Candi Miniatur", 
      kategori: "Dekorasi",
      jumlah: 2, 
      kondisi: "Baik",
      lokasi: "Gudang B",
      keterangan: "Replika candi untuk pementasan tradisional"
    },
    { 
      id: 6, 
      nama: "Meja Kayu Jati", 
      kategori: "Furniture",
      jumlah: 6, 
      kondisi: "Baik",
      lokasi: "Gudang B",
      keterangan: "Meja kayu untuk berbagai keperluan"
    },
    { 
      id: 7, 
      nama: "Lampu Sorot LED", 
      kategori: "Lighting",
      jumlah: 15, 
      kondisi: "Baik",
      lokasi: "Ruang Teknis",
      keterangan: "Lampu sorot dengan berbagai warna"
    },
    { 
      id: 8, 
      nama: "Backdrop Batik", 
      kategori: "Dekorasi",
      jumlah: 4, 
      kondisi: "Baik",
      lokasi: "Gudang C",
      keterangan: "Kain batik untuk latar belakang"
    },
    { 
      id: 9, 
      nama: "Wayang Kulit Set", 
      kategori: "Properti",
      jumlah: 1, 
      kondisi: "Baik",
      lokasi: "Lemari Khusus",
      keterangan: "Set lengkap wayang kulit"
    },
    { 
      id: 10, 
      nama: "Gamelan Jawa", 
      kategori: "Alat Musik",
      jumlah: 1, 
      kondisi: "Baik",
      lokasi: "Ruang Musik",
      keterangan: "Set gamelan lengkap untuk iringan"
    },
    { 
      id: 11, 
      nama: "Tangga Lipat", 
      kategori: "Set Panggung",
      jumlah: 4, 
      kondisi: "Baik",
      lokasi: "Gudang A",
      keterangan: "Tangga portable untuk berbagai scene"
    },
    { 
      id: 12, 
      nama: "Pedang Kayu", 
      kategori: "Properti",
      jumlah: 20, 
      kondisi: "Baik",
      lokasi: "Gudang C",
      keterangan: "Pedang tiruan untuk adegan perang"
    },
  ];

  // State management
  const [properties, setProperties] = useState(initialProperties);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nama: "",
    kategori: "Set Panggung",
    jumlah: "",
    kondisi: "Baik",
    lokasi: "",
    keterangan: ""
  });
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Array kategori
  const categories = ["Semua", "Set Panggung", "Furniture", "Dekorasi", "Lighting", "Properti", "Alat Musik"];

  // Hitung statistik
  const totalItems = properties.reduce((sum, item) => sum + parseInt(item.jumlah), 0);
  const totalCategories = [...new Set(properties.map(item => item.kategori))].length;
  const lowStock = properties.filter(item => parseInt(item.jumlah) <= 3).length;

  // Filter properti
  const filteredProperties = properties.filter(property => {
    const matchesCategory = filterCategory === "Semua" || property.kategori === filterCategory;
    const matchesSearch = property.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          property.kategori.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handler submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // Update properti yang ada
      setProperties(properties.map(prop => 
        prop.id === editingId 
          ? { ...formData, id: editingId, jumlah: parseInt(formData.jumlah) }
          : prop
      ));
      setEditingId(null);
    } else {
      // Tambah properti baru
      const newProperty = {
        ...formData,
        id: properties.length > 0 ? Math.max(...properties.map(p => p.id)) + 1 : 1,
        jumlah: parseInt(formData.jumlah)
      };
      setProperties([...properties, newProperty]);
    }
    
    // Reset form
    resetForm();
  };

  // Handler edit - PERBAIKAN DI SINI
  const handleEdit = (property) => {
    setFormData({
      nama: property.nama,
      kategori: property.kategori,
      jumlah: property.jumlah.toString(), // Convert ke string untuk input
      kondisi: property.kondisi,
      lokasi: property.lokasi,
      keterangan: property.keterangan || ""
    });
    setEditingId(property.id);
    setShowForm(true);
    
    // Scroll ke form setelah render
    setTimeout(() => {
      window.scrollTo({ 
        top: document.body.scrollHeight, 
        behavior: 'smooth' 
      });
    }, 100);
  };

  // Handler delete
  const handleDelete = (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus properti ini?")) {
      setProperties(properties.filter(prop => prop.id !== id));
    }
  };

  // Handler cancel/reset form
  const resetForm = () => {
    setFormData({
      nama: "",
      kategori: "Set Panggung",
      jumlah: "",
      kondisi: "Baik",
      lokasi: "",
      keterangan: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <>
      {/* Header dengan props */}
      <Header 
        totalItems={totalItems}
        totalCategories={totalCategories}
        lowStock={lowStock}
      />

      {/* Filter Section dengan props */}
      <FilterSection 
        categories={categories}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Property Grid */}
      {filteredProperties.length > 0 ? (
        <div className="inventory-grid">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          message="Tidak ada properti ditemukan"
          subMessage="Coba ubah filter atau kata kunci pencarian"
        />
      )}

      {/* Add Button */}
      <div className="action-bar">
        <button 
          className="btn btn-add"
          onClick={() => {
            if (showForm && !editingId) {
              resetForm();
            } else {
              setShowForm(true);
              setEditingId(null);
            }
          }}
        >
          {showForm && !editingId ? "Tutup Form" : "Tambah Properti"}
        </button>
      </div>

      {/* Form dengan props */}
      {showForm && (
        <PropertyForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onCancel={resetForm}
          isEditing={!!editingId}
        />
      )}
    </>
  );
}

export default App;