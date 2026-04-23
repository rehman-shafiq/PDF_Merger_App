import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../Navbar/Navbar';
import axios from 'axios';

interface UploadedFile {
    id: string;
    name: string;
    size: number;
    file: File;
    uploadId?: string;
    uploadStatus: 'pending' | 'uploading' | 'uploaded' | 'error';
}

const FileMerger: React.FC = () => {
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            handleFiles(e.target.files);
        }
    };

    const handleFiles = (fileList: FileList) => {
        const newFiles: UploadedFile[] = [];
        for (let i = 0; i < fileList.length; i++) {
            const file = fileList[i];
            if (file.type === 'application/pdf') {
                newFiles.push({
                    id: Math.random().toString(36).substr(2, 9),
                    name: file.name,
                    size: file.size,
                    file: file,
                    uploadStatus: 'pending'
                });
            }
        }
        setFiles([...files, ...newFiles]);
        newFiles.forEach(file => uploadFile(file));
    };

    const uploadFile = async (fileObj: UploadedFile) => {
        setFiles(prev => prev.map(f =>
            f.id === fileObj.id ? { ...f, uploadStatus: 'uploading' } : f
        ));

        const formData = new FormData();
        formData.append('file[]', fileObj.file);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/upload-pdf', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            console.log("Backend Response:", data);

            if (response.ok) {
                setFiles(prev => prev.map(f =>
                    f.id === fileObj.id
                        ? {
                            ...f,
                            uploadStatus: 'uploaded',
                            uploadId: data.files && data.files[0] ? data.files[0].id : null
                        }
                        : f
                ));
            } else {
                throw new Error(data.message || 'Upload failed');
            }
        } catch (err: any) {
            console.error("Upload error:", err);
            setFiles(prev => prev.map(f =>
                f.id === fileObj.id ? { ...f, uploadStatus: 'error' } : f
            ));
        }
    };


    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    };

    const removeFile = (id: string) => {
        setFiles(files.filter(f => f.id !== id));
    };

    const handleMergePDFs = async () => {
        const validFiles = files.filter(
            f => f.uploadStatus === 'uploaded' && f.uploadId
        );

        const pendingIds = validFiles.map(f => f.uploadId);
        console.log("Sending IDs:", pendingIds);

        if (pendingIds.length === 0) {
            alert("No uploaded files found to merge.");
            return;
        }

        setUploading(true);

        const mergePDF = async () => {
            try {
                const response = await fetch("http://127.0.0.1:8000/api/merge-pdf", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        file_ids: pendingIds,
                    }),
                });

                const blob = await response.blob();

                const url = window.URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "merged.pdf";
                document.body.appendChild(a);
                a.click();
                a.remove();

            } catch (error) {
                console.error(error);
            }
        };

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/merge-pdf',
                {
                    file_ids: pendingIds
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                }
            );
            const data = response.data;
            if (data.file_url) {
                window.open(data.file_url, '_blank');
            } else {
                alert("Merge successful,");
                mergePDF();
            }

        } catch (error: any) {
            if (error.response) {
                console.error("Validation Errors:", error.response.data.errors);
                alert(error.response.data.message || 'Merge failed');
            } else {
                console.error("Request Error:", error.message);
                alert("Something went wrong with the request.");
            }
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="bg-white">
            <Navbar />

            {/* Upload Section */}
            <motion.section
                className="py-5"
                style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="container">
                    <motion.div
                        className="text-white text-center mb-5"
                        {...fadeInUp}
                    >
                        <h1 className="display-4 fw-bold mb-3">Merge Your PDF Files</h1>
                        <p className="lead">Upload multiple PDF files and merge them into one</p>
                    </motion.div>

                    {/* Drop Zone */}
                    <motion.div
                        className="row justify-content-center"
                        {...fadeInUp}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="col-lg-8">
                            <motion.div
                                className={`border-3 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all ${isDragging ? 'border-white bg-white bg-opacity-20' : 'border-white-50'}`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                style={{
                                    borderStyle: 'dashed',
                                    opacity: isDragging ? 0.9 : 1
                                }}
                                whileHover={{ scale: 1.02 }}
                            >
                                <i className="fas fa-cloud-upload-alt fa-5x text-white mb-3"></i>
                                <h3 className="text-white fw-bold mb-2">Drag and Drop PDF Files</h3>
                                <p className="text-white mb-3">or click the button below to select files</p>
                                <label className="btn btn-light btn-lg hover-lift">
                                    <i className="fas fa-plus me-2"></i>
                                    Select Files
                                    <input
                                        type="file"
                                        multiple
                                        accept=".pdf"
                                        onChange={handleFileInput}
                                        style={{ display: 'none' }}
                                    />
                                </label>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Files List */}
            {files.length > 0 && (
                <motion.section
                    className="py-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="container">
                        <motion.h2
                            className="fw-bold mb-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <i className="fas fa-file-pdf text-primary me-2"></i>
                            Selected Files ({files.length})
                        </motion.h2>

                        <div className="row g-3 mb-4">
                            {files.map((file, index) => (
                                <motion.div
                                    key={file.id}
                                    className="col-12"
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="card shadow-sm hover-shadow p-4">
                                        <div className="row align-items-center">
                                            <div className="col">
                                                <div className="d-flex align-items-center">
                                                    <i className={`fas fa-file-pdf fa-2x me-3 ${file.uploadStatus === 'uploaded' ? 'text-success' :
                                                        file.uploadStatus === 'uploading' ? 'text-warning' :
                                                            file.uploadStatus === 'error' ? 'text-danger' : 'text-danger'
                                                        }`}></i>
                                                    <div>
                                                        <h5 className="mb-1">{file.name}</h5>
                                                        <small className="text-muted">{formatFileSize(file.size)}</small>
                                                        <div className="mt-1">
                                                            {file.uploadStatus === 'pending' && (
                                                                <small className="text-muted">Ready to upload</small>
                                                            )}
                                                            {file.uploadStatus === 'uploading' && (
                                                                <small className="text-warning">
                                                                    <i className="fas fa-spinner fa-spin me-1"></i>Uploading...
                                                                </small>
                                                            )}
                                                            {file.uploadStatus === 'uploaded' && (
                                                                <small className="text-success">
                                                                    <i className="fas fa-check me-1"></i>Uploaded
                                                                </small>
                                                            )}
                                                            {file.uploadStatus === 'error' && (
                                                                <small className="text-danger">
                                                                    <i className="fas fa-exclamation-triangle me-1"></i>Upload failed
                                                                </small>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-auto">
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => removeFile(file.id)}
                                                    disabled={uploading || file.uploadStatus === 'uploading'}
                                                >
                                                    <i className="fas fa-trash me-2"></i>Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="d-flex gap-3">
                            <button
                                className="btn btn-primary btn-lg shadow-lg hover-lift flex-grow-1"
                                onClick={handleMergePDFs}
                                disabled={uploading || files.filter(f => f.uploadStatus === 'uploaded').length < 2}
                            >
                                <i className="fas fa-compress me-2"></i>
                                {uploading ? 'Merging...' : 'Merge PDFs'}
                            </button>
                            <button
                                className="btn btn-outline-secondary btn-lg"
                                onClick={() => setFiles([])}
                                disabled={uploading}
                            >
                                <i className="fas fa-redo me-2"></i>
                                Clear All
                            </button>
                        </div>
                    </div>
                </motion.section>
            )}

            {/* Info Cards */}
            <motion.section
                className="py-5 bg-light"
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            >
                <div className="container">
                    <div className="row g-4">
                        <motion.div
                            className="col-md-4"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-center p-4">
                                <i className="fas fa-lock fa-3x text-primary mb-3"></i>
                                <h5>Secure & Private</h5>
                                <p>Your files are encrypted and deleted after processing.</p>
                            </div>
                        </motion.div>
                        <motion.div
                            className="col-md-4"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-center p-4">
                                <i className="fas fa-bolt fa-3x text-warning mb-3"></i>
                                <h5>Lightning Fast</h5>
                                <p>Merge multiple PDFs in seconds without losing quality.</p>
                            </div>
                        </motion.div>
                        <motion.div
                            className="col-md-4"
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-center p-4">
                                <i className="fas fa-mobile-alt fa-3x text-info mb-3"></i>
                                <h5>Works Everywhere</h5>
                                <p>Merge PDFs from any device, anytime, anywhere.</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Footer */}
            <footer className="text-center py-3 bg-dark text-white">
                <div className="container">
                    <p className="mb-0">© 2026 PDF Merger. Built with React + Bootstrap.</p>
                </div>
            </footer>
        </div>
    );
};

export default FileMerger;