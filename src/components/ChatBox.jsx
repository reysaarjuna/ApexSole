import { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';
import { Send, Image as ImageIcon, X } from 'lucide-react';
import { compressImageToBase64 } from '../utils/imageCompressor';
import './ChatBox.css';

const ChatBox = ({ chatId, currentUserRole, customerName }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!chatId) return;

    // Listen to messages subcollection
    const q = query(
      collection(db, 'chats', chatId, 'messages'),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
      setTimeout(scrollToBottom, 100);
    });

    return () => unsubscribe();
  }, [chatId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Hanya file gambar yang diperbolehkan!');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran gambar maksimal 5MB');
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() && !imageFile) return;
    
    setIsSending(true);
    let imageBase64 = null;

    if (imageFile) {
      try {
        // Compress image to Base64 to save in Firestore (max 1MB)
        imageBase64 = await compressImageToBase64(imageFile, 800, 0.7);
      } catch (err) {
        console.error("Failed to compress image", err);
        alert("Gagal memproses gambar.");
        setIsSending(false);
        return;
      }
    }

    try {
      await addDoc(collection(db, 'chats', chatId, 'messages'), {
        text: newMessage.trim(),
        imageUrl: imageBase64, // Saved directly as Base64 string
        sender: currentUserRole,
        createdAt: serverTimestamp()
      });

      setNewMessage('');
      clearImage();
    } catch (err) {
      console.error("Failed to send message", err);
      alert("Gagal mengirim pesan.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-title">
          <h3>{currentUserRole === 'admin' ? `Chat dengan: ${customerName || 'Pelanggan'}` : 'Konsultasi Apex Sole'}</h3>
          <span className="chat-status">
            <span className="status-dot"></span> Online
          </span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>Belum ada pesan. Silakan mulai obrolan!</p>
            {currentUserRole === 'customer' && <p>Kirimkan foto sepatu Anda untuk konsultasi.</p>}
          </div>
        ) : (
          messages.map((msg) => {
            const isMine = msg.sender === currentUserRole;
            return (
              <div key={msg.id} className={`chat-bubble-wrapper ${isMine ? 'mine' : 'theirs'}`}>
                <div className={`chat-bubble ${isMine ? 'mine' : 'theirs'}`}>
                  {msg.imageUrl && (
                    <img src={msg.imageUrl} alt="Lampiran" className="chat-image" />
                  )}
                  {msg.text && <p className="chat-text">{msg.text}</p>}
                  <span className="chat-time">
                    {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                  </span>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        {imagePreview && (
          <div className="image-preview-container">
            <img src={imagePreview} alt="Preview" />
            <button type="button" className="remove-image-btn" onClick={clearImage}>
              <X size={16} />
            </button>
          </div>
        )}
        
        <form onSubmit={handleSendMessage} className="chat-form">
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
          
          <button 
            type="button" 
            className="attach-btn" 
            onClick={() => fileInputRef.current?.click()}
            title="Lampirkan Foto"
          >
            <ImageIcon size={20} />
          </button>
          
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Ketik pesan..." 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={isSending}
          />
          
          <button type="submit" className="send-btn" disabled={isSending || (!newMessage.trim() && !imageFile)}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;
