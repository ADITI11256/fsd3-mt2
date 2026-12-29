import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    document.title = 'Report Item | Campus Lost & Found Portal';
  }, []);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setServerError('');
    try {
      const response = await createItem(payload);
      const createdId = response?.item?._id;
      if (createdId) {
        navigate(`/items/${createdId}`, {
          state: { notice: 'Item report submitted successfully.' },
        });
      } else {
        navigate('/items', {
          state: { notice: 'Item report submitted successfully.' },
        });
      }
    } catch (error) {
      setServerError(
        error.message || 'Could not submit the report. Please check your entries.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Share clear details about the item and where it was seen so fellow
            students can quickly verify and return it.
          </p>
        </div>
      </div>

      <ItemForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/items')}
        submitLabel="Submit Report"
        submitting={submitting}
        serverError={serverError}
        mode="create"
      />
    </div>
  );
}

export default ReportItem;
