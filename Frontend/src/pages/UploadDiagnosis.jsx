import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ImagePlus,
  Info,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import PageHeader from '../components/portal/PageHeader';
import { DEVICE_CATEGORIES } from '../utils/constants';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function UploadDiagnosis() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [formValues, setFormValues] = useState({
    category: '',
    brand: '',
    model: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [statusNotice, setStatusNotice] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelection = (file) => {
    if (!file) {
      return;
    }

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: 'Please upload a PNG, JPG, or WEBP image file.',
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        image: 'Image must be 10 MB or smaller.',
      }));
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setErrors((prev) => ({ ...prev, image: '' }));
    setStatusNotice('');
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0];
    handleFileSelection(droppedFile);
  };

  const handleRemoveImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setStatusNotice('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!selectedFile) {
      nextErrors.image = 'Upload an image of the appliance or machinery.';
    }
    if (!formValues.category) {
      nextErrors.category = 'Select a device category.';
    }
    if (!formValues.brand.trim()) {
      nextErrors.brand = 'Enter the device brand or manufacturer.';
    }
    if (!formValues.description.trim()) {
      nextErrors.description = 'Describe the visible fault or symptom.';
    } else if (formValues.description.trim().length < 10) {
      nextErrors.description =
        'Provide at least 10 characters describing the issue.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusNotice('');
      return;
    }

    setStatusNotice(
      'Diagnosis intake form validated (UI only). Submission to the Backend and Gemini Vision AI Service will be enabled in the integration phase.'
    );
  };

  return (
    <div>
      <PageHeader
        kicker="Visual Fault Intake"
        icon={Upload}
        title="Upload Device for AI Diagnosis"
        subtitle="Provide a clear photo of the affected component along with device details so Fixora-AI can analyze visible faults and assess safety risks."
        actions={
          <Link to="/diagnosis/result" className="fx-pbtn fx-pbtn-outline">
            <span>View Result Layout</span>
          </Link>
        }
      />

      {statusNotice && (
        <div className="fx-notice-banner" role="status">
          <Info size={18} aria-hidden="true" />
          <div>
            <strong>Ready for integration:</strong> {statusNotice}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="fx-upload-grid">
          {/* Left: Drag-and-Drop Image Upload */}
          <section className="fx-card" aria-labelledby="image-upload-heading">
            <div className="fx-card-header">
              <h2 id="image-upload-heading" className="fx-card-title">
                <ImagePlus size={18} aria-hidden="true" />
                <span>Device Image Upload</span>
              </h2>
            </div>

            {!selectedFile ? (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`fx-dropzone ${
                  isDragging ? 'fx-dropzone-active' : ''
                } ${errors.image ? 'fx-dropzone-error' : ''}`}
              >
                <div className="fx-dropzone-icon" aria-hidden="true">
                  <Upload size={24} />
                </div>
                <p className="fx-dropzone-title">
                  Drag and drop your appliance photo here
                </p>
                <p className="fx-dropzone-hint">
                  Supports PNG, JPG, or WEBP up to 10 MB
                </p>
                <span className="fx-pbtn fx-pbtn-outline">
                  Browse Image File
                </span>
              </div>
            ) : (
              <div className="fx-preview-box">
                <img
                  src={previewUrl}
                  alt={`Uploaded preview of ${selectedFile.name}`}
                  className="fx-preview-img"
                />
                <div className="fx-preview-meta">
                  <div>
                    <div className="fx-preview-name">{selectedFile.name}</div>
                    <div className="fx-preview-size">
                      {formatFileSize(selectedFile.size)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="fx-remove-btn"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFileSelection(e.target.files?.[0])}
              className="fx-sr-only"
              aria-label="Upload device image"
            />

            {errors.image && (
              <p className="fx-perror" style={{ marginTop: '0.65rem' }} role="alert">
                {errors.image}
              </p>
            )}
          </section>

          {/* Right: Device & Problem Details */}
          <section className="fx-card" aria-labelledby="device-details-heading">
            <div className="fx-card-header">
              <h2 id="device-details-heading" className="fx-card-title">
                <span>Device &amp; Symptom Details</span>
              </h2>
            </div>

            <div className="fx-form-stack">
              <div className="fx-pfield">
                <label htmlFor="device-category" className="fx-plabel">
                  Device Category *
                </label>
                <select
                  id="device-category"
                  name="category"
                  value={formValues.category}
                  onChange={handleFieldChange}
                  className="fx-pselect"
                  aria-invalid={Boolean(errors.category)}
                >
                  <option value="">Select a category</option>
                  {DEVICE_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="fx-perror" role="alert">
                    {errors.category}
                  </p>
                )}
              </div>

              <div className="fx-form-row-2">
                <div className="fx-pfield">
                  <label htmlFor="device-brand" className="fx-plabel">
                    Brand *
                  </label>
                  <input
                    id="device-brand"
                    name="brand"
                    type="text"
                    value={formValues.brand}
                    onChange={handleFieldChange}
                    placeholder="e.g., Bosch, LG, Carrier"
                    className="fx-pinput"
                    aria-invalid={Boolean(errors.brand)}
                  />
                  {errors.brand && (
                    <p className="fx-perror" role="alert">
                      {errors.brand}
                    </p>
                  )}
                </div>

                <div className="fx-pfield">
                  <label htmlFor="device-model" className="fx-plabel">
                    Model (Optional)
                  </label>
                  <input
                    id="device-model"
                    name="model"
                    type="text"
                    value={formValues.model}
                    onChange={handleFieldChange}
                    placeholder="e.g., WAW285H2"
                    className="fx-pinput"
                  />
                </div>
              </div>

              <div className="fx-pfield">
                <label htmlFor="problem-description" className="fx-plabel">
                  Problem Description *
                </label>
                <textarea
                  id="problem-description"
                  name="description"
                  value={formValues.description}
                  onChange={handleFieldChange}
                  placeholder="Describe visible damage, unusual sounds, error codes, leaks, or when the issue started..."
                  className="fx-ptextarea"
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                  <p className="fx-perror" role="alert">
                    {errors.description}
                  </p>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: '0.82rem',
                  color: '#475569',
                }}
              >
                <ShieldAlert size={16} color="#d97706" aria-hidden="true" />
                <span>
                  Disconnect power or shut off supply lines before photographing
                  internal components.
                </span>
              </div>

              <button type="submit" className="fx-pbtn fx-pbtn-primary">
                <span>Submit for Diagnosis</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}

export default UploadDiagnosis;
