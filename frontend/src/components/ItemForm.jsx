import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { ITEM_CATEGORIES } from '../services/item.service';

const getTodayInputValue = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const toDateInputValue = (value) => {
  if (!value) return getTodayInputValue();
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return getTodayInputValue();
  return parsed.toISOString().split('T')[0];
};

function ItemForm({
  initialValues = null,
  onSubmit,
  onCancel,
  submitLabel = 'Submit Report',
  submitting = false,
  serverError = '',
  mode = 'create',
}) {
  const [formData, setFormData] = useState({
    itemName: initialValues?.itemName || '',
    description: initialValues?.description || '',
    reportType: initialValues?.reportType || 'Lost',
    category: initialValues?.category || 'Electronics',
    location: initialValues?.location || '',
    reportDate: initialValues?.reportDate
      ? toDateInputValue(initialValues.reportDate)
      : getTodayInputValue(),
    studentName: initialValues?.studentName || '',
    rollNumber: initialValues?.rollNumber || '',
    contactEmail: initialValues?.contactEmail || '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleTypeSelect = (reportType) => {
    setFormData((prev) => ({ ...prev, reportType }));
    if (errors.reportType) {
      setErrors((prev) => ({ ...prev, reportType: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.itemName.trim() || formData.itemName.trim().length < 2) {
      nextErrors.itemName = 'Enter an item name (at least 2 characters).';
    }
    if (
      !formData.description.trim() ||
      formData.description.trim().length < 5
    ) {
      nextErrors.description =
        'Provide a brief description (at least 5 characters).';
    }
    if (!['Lost', 'Found'].includes(formData.reportType)) {
      nextErrors.reportType = 'Choose either Lost or Found.';
    }
    if (!ITEM_CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Select a valid item category.';
    }
    if (!formData.location.trim() || formData.location.trim().length < 2) {
      nextErrors.location = 'Specify where the item was lost or found.';
    }
    if (!formData.reportDate) {
      nextErrors.reportDate = 'Choose the report date.';
    }
    if (!formData.studentName.trim() || formData.studentName.trim().length < 2) {
      nextErrors.studentName = 'Enter the student name.';
    }
    if (!formData.rollNumber.trim() || formData.rollNumber.trim().length < 2) {
      nextErrors.rollNumber = 'Enter a valid roll number.';
    }
    if (
      !formData.contactEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail.trim())
    ) {
      nextErrors.contactEmail = 'Enter a valid contact email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    await onSubmit({
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim().toLowerCase(),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card card-padded form-layout" id="item-report-form">
      {serverError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{serverError}</span>
        </div>
      )}

      <div className="form-section">
        <h2 className="form-section-title">Item Information</h2>

        <div className="form-field">
          <span className="label">
            Report Type<span className="required-star">*</span>
          </span>
          <div className="segmented-toggle" role="group" aria-label="Report type">
            <button
              type="button"
              id="type-lost-btn"
              className={`toggle-option${
                formData.reportType === 'Lost' ? ' selected-lost' : ''
              }`}
              onClick={() => handleTypeSelect('Lost')}
              aria-pressed={formData.reportType === 'Lost'}
            >
              <AlertCircle size={16} />
              <span>Lost Item</span>
            </button>
            <button
              type="button"
              id="type-found-btn"
              className={`toggle-option${
                formData.reportType === 'Found' ? ' selected-found' : ''
              }`}
              onClick={() => handleTypeSelect('Found')}
              aria-pressed={formData.reportType === 'Found'}
            >
              <CheckCircle2 size={16} />
              <span>Found Item</span>
            </button>
          </div>
          {errors.reportType && (
            <span className="field-error">{errors.reportType}</span>
          )}
        </div>

        <div className="form-grid">
          <div className="form-field form-field-full">
            <label htmlFor="itemName" className="label">
              Item Name<span className="required-star">*</span>
            </label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              className={`input${errors.itemName ? ' input-error' : ''}`}
              placeholder="e.g., Black Casio Scientific Calculator, Student ID Card"
              value={formData.itemName}
              onChange={handleChange}
              maxLength={120}
            />
            {errors.itemName && (
              <span className="field-error">{errors.itemName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="category" className="label">
              Category<span className="required-star">*</span>
            </label>
            <select
              id="category"
              name="category"
              className={`select${errors.category ? ' input-error' : ''}`}
              value={formData.category}
              onChange={handleChange}
            >
              {ITEM_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <span className="field-error">{errors.category}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="reportDate" className="label">
              Date {formData.reportType === 'Lost' ? 'Lost' : 'Found'}
              <span className="required-star">*</span>
            </label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              className={`input${errors.reportDate ? ' input-error' : ''}`}
              value={formData.reportDate}
              onChange={handleChange}
            />
            {errors.reportDate && (
              <span className="field-error">{errors.reportDate}</span>
            )}
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="location" className="label">
              Campus Location<span className="required-star">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className={`input${errors.location ? ' input-error' : ''}`}
              placeholder="e.g., Central Library 2nd Floor, Academic Block B Room 204"
              value={formData.location}
              onChange={handleChange}
              maxLength={150}
            />
            {errors.location && (
              <span className="field-error">{errors.location}</span>
            )}
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="description" className="label">
              Description<span className="required-star">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className={`textarea${errors.description ? ' input-error' : ''}`}
              placeholder="Include color, brand, unique marks, stickers, or contents that help verify ownership."
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
            />
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Student Contact Details</h2>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="studentName" className="label">
              Student Name<span className="required-star">*</span>
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              className={`input${errors.studentName ? ' input-error' : ''}`}
              placeholder="Full name"
              value={formData.studentName}
              onChange={handleChange}
              maxLength={100}
            />
            {errors.studentName && (
              <span className="field-error">{errors.studentName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="rollNumber" className="label">
              Roll Number<span className="required-star">*</span>
            </label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              className={`input mono${errors.rollNumber ? ' input-error' : ''}`}
              placeholder="e.g., 2500320100076"
              value={formData.rollNumber}
              onChange={handleChange}
              maxLength={40}
            />
            {errors.rollNumber && (
              <span className="field-error">{errors.rollNumber}</span>
            )}
          </div>

          <div className="form-field form-field-full">
            <label htmlFor="contactEmail" className="label">
              Contact Email<span className="required-star">*</span>
            </label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              className={`input${errors.contactEmail ? ' input-error' : ''}`}
              placeholder="student@campus.edu"
              value={formData.contactEmail}
              onChange={handleChange}
            />
            {errors.contactEmail && (
              <span className="field-error">{errors.contactEmail}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-footer">
        <div className="form-note">
          <Info size={16} />
          <span>
            {mode === 'create'
              ? 'New reports are automatically marked Open.'
              : 'Status can be updated from the item details panel.'}
          </span>
        </div>

        <div className="form-actions">
          {onCancel && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={submitting}
              id="form-cancel-btn"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
            id="form-submit-btn"
          >
            {submitting && (
              <Loader2 size={16} className="spin" aria-hidden="true" />
            )}
            <span>{submitting ? 'Saving...' : submitLabel}</span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default ItemForm;
