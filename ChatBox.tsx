import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send } from 'lucide-react';

export function ChatBox() {
  const [message, setMessage] = useState('');

  const handleSendEmail = () => {
    if (message.trim()) {
      const subject = 'پیام از سایت';
      const body = encodeURIComponent(message);
      window.open(`mailto:ticketsuupporting@gmail.com?subject=${subject}&body=${body}`, '_blank');
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendEmail();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 flex items-center gap-3 p-3 rounded-full shadow-xl z-50 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600" style={{ boxShadow: '0 10px 30px rgba(0, 188, 212, 0.4)' }}>
      <Input
        type="text"
        placeholder="هر چیزی بپرس..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        className="min-w-56 bg-white dark:bg-gray-800 border-0 rounded-3xl px-4 text-gray-900 dark:text-white"
      />
      <Button
        onClick={handleSendEmail}
        size="icon"
        className="rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:scale-110 transition-transform w-10 h-10"
      >
        <Send className="h-5 w-5" />
      </Button>
    </div>
  );
}