import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petType: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => {
      setFormStatus('');
      setFormData({ name: '', email: '', phone: '', petType: '', message: '' });
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-4 text-center mb-8">
        <p className="text-gray-600">📞 06 12 34 56 78</p>
        <p className="text-gray-600">📧 contact@animaux-peynet.fr</p>
        <p className="text-gray-600">📍 La Balme-de-Sillingy et alentours</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-8 rounded-lg shadow-md">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Nom complet *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Téléphone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Type d'animal</label>
          <select
            name="petType"
            value={formData.petType}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">Sélectionnez...</option>
            <option value="chien">Chien</option>
            <option value="chat">Chat</option>
            <option value="rongeur">Rongeur</option>
            <option value="autre">Autre</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Envoyer le message
        </button>

        {formStatus === 'success' && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            ✓ Message envoyé avec succès !
          </div>
        )}
      </form>
    </div>
  );
}