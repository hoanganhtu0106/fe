import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

function Profile() {
  const { user, login } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditEmail(user.email || '');
    }
  }, [user]);

  const handleSave = async () => {
    if (!editName.trim() || !editEmail.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      const updatedUser = { ...user, name: editName, email: editEmail };
      login(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setSuccess('Cập nhật thành công!');
      setIsEditing(false);
    } catch (err) {
      setError('Cập nhật thất bại.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditName(user?.name || '');
    setEditEmail(user?.email || '');
    setIsEditing(false);
    setError('');
  };

  return (
    <div className={`container mx-auto p-6 max-w-2xl ${isVisible ? 'fade-in' : ''}`}>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">Thông tin cá nhân</h1>

        {success && <p className="text-green-600 text-center mb-4 font-medium">{success}</p>}
        {error && <p className="text-red-600 text-center mb-4 font-medium">{error}</p>}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tên</label>
            {isEditing ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nhập tên"
              />
            ) : (
              <p className="text-lg font-medium text-gray-800">{user?.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            {isEditing ? (
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nhập email"
              />
            ) : (
              <p className="text-lg font-medium text-gray-800">{user?.email}</p>
            )}
          </div>

          <div className="flex justify-center gap-4 mt-8">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-500 text-white px-8 py-3 rounded-md hover:bg-blue-600 transition text-lg font-medium"
              >
                Chỉnh sửa
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-green-500 text-white px-8 py-3 rounded-md hover:bg-green-600 disabled:opacity-50 transition text-lg font-medium"
                >
                  {isSaving ? 'Đang lưu...' : 'Lưu'}
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-8 py-3 rounded-md hover:bg-gray-600 transition text-lg font-medium"
                >
                  Hủy
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;