import React, { useState, useEffect } from 'react';

const GalleryAdmin = () => {
    // --- States ---
    const [banners, setBanners] = useState([]); 
    const [photos, setPhotos] = useState([]);   
    const [title, setTitle] = useState('');
    
    // નવી State: Category (Default: General)
    const [category, setCategory] = useState('General'); 
    
    const [files, setFiles] = useState(null);
    const [bannerFile, setBannerFile] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const bannerRes = await fetch('http://localhost:5000/api/banners');
            const galleryRes = await fetch('http://localhost:5000/api/gallery');
            setBanners(await bannerRes.json());
            setPhotos(await galleryRes.json());
        } catch (err) { console.error(err); }
    };

    // --- 1. UPLOAD BANNER ---
    const handleBannerUpload = async (e) => {
        e.preventDefault();
        if (!bannerFile) return alert("Select a file");

        const formData = new FormData();
        formData.append('banner', bannerFile);

        try {
            await fetch('http://localhost:5000/api/banners', { method: 'POST', body: formData });
            setBannerFile(null);
            document.getElementById('bannerInput').value = "";
            alert("Banner Added to Slider!");
            fetchData();
        } catch (err) { alert("Error"); }
    };

    const deleteBanner = async (id) => {
        if (confirm("Delete this banner?")) {
            await fetch(`http://localhost:5000/api/banners/${id}`, { method: 'DELETE' });
            fetchData();
        }
    };

    // --- 2. UPLOAD GALLERY (With Category) ---
    const handleGalleryUpload = async (e) => {
        e.preventDefault();
        if (!files) return alert("Select files");
        
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) formData.append('photos', files[i]);
        formData.append('title', title);
        
        // Category પણ મોકલો
        formData.append('category', category);

        try {
            await fetch('http://localhost:5000/api/gallery', { method: 'POST', body: formData });
            setTitle(''); 
            setFiles(null); 
            setCategory('General'); // Reset category
            document.getElementById('galleryInput').value = "";
            alert("Gallery Updated Successfully!");
            fetchData();
        } catch (err) { alert("Error"); }
    };

    const deletePhoto = async (id) => {
        if (confirm("Delete gallery photo?")) {
            await fetch(`http://localhost:5000/api/gallery/${id}`, { method: 'DELETE' });
            fetchData();
        }
    };

    return (
        <div>
            <h3>Website Media Manager</h3>

            {/* --- SECTION 1: HOME PAGE SLIDER --- */}
            <div className="card" style={{ padding: '20px', marginBottom: '30px', borderLeft: '5px solid #e67e22' }}>
                <h4 style={{ color: '#e67e22' }}>Home Page Slider Images</h4>
                <form onSubmit={handleBannerUpload} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                    <input id="bannerInput" type="file" onChange={(e) => setBannerFile(e.target.files[0])} required />
                    <button type="submit" className="btn" style={{ background: '#e67e22', color: 'white' }}>Add to Slider</button>
                </form>

                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px' }}>
                    {banners.map(b => (
                        <div key={b.id} style={{ position: 'relative', minWidth: '150px' }}>
                            <img src={b.imageUrl} style={{ width: '150px', height: '80px', objectFit: 'cover', borderRadius: '5px', border: '1px solid #ddd' }} />
                            <button onClick={() => deleteBanner(b.id)} style={{ position: 'absolute', top: 0, right: 0, background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>X</button>
                        </div>
                    ))}
                </div>
            </div>

            <hr />

            {/* --- SECTION 2: GALLERY --- */}
            <div className="card" style={{ padding: '20px', marginTop: '30px', borderLeft: '5px solid #27ae60' }}>
                <h4 style={{ color: '#27ae60' }}>Gallery Photos</h4>
                
                <form onSubmit={handleGalleryUpload} style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
                    <input type="text" placeholder="Title (Optional)" value={title} onChange={e => setTitle(e.target.value)} className="form-input" style={{flex: 1}} />
                    
                    {/* Category Selection Dropdown */}
                    <select value={category} onChange={e => setCategory(e.target.value)} className="form-input" style={{flex: 1, padding: '10px'}}>
                        <option value="General">General</option>
                        <option value="Rooms">Rooms</option>
                        <option value="Library">Library</option>
                        <option value="Mess">Mess</option>
                        <option value="Events">Events</option>
                    </select>

                    <input id="galleryInput" type="file" multiple onChange={e => setFiles(e.target.files)} required style={{flex: 1}} />
                    <button type="submit" className="btn btn-success">Upload</button>
                </form>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '15px', marginTop: '20px' }}>
                    {photos.map(p => (
                        <div key={p.id} style={{ textAlign: 'center', border: '1px solid #eee', padding: '5px' }}>
                            <img src={p.imageUrl} style={{ width: '100%', height: '80px', objectFit: 'cover' }} />
                            {/* Display Category Name */}
                            <p style={{ fontSize: '10px', color: '#666', fontWeight: 'bold', margin: '2px' }}>{p.category || 'General'}</p>
                            <button onClick={() => deletePhoto(p.id)} className="btn btn-danger" style={{ fontSize: '10px', marginTop: '5px' }}>Delete</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GalleryAdmin;