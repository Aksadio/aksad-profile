import { useState } from 'react';
import { Mail, MessageCircle, Copy, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

type ContactPurpose = 'collaboration' | 'hiring' | 'freelance' | 'general' | '';

interface DraftMessage {
  email: string;
  whatsapp: string;
}

export default function ContactSection() {
  const [purpose, setPurpose] = useState<ContactPurpose>('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState<DraftMessage | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const [loading, setLoading] = useState(false);

  const generateDraft = trpc.contact.generateDraft.useMutation();

  const handleGenerateDraft = async () => {
    if (!purpose || !name) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const result = await generateDraft.mutateAsync({
        purpose,
        name,
        message,
      });
      setDraft(result);
      toast.success('Draft generated successfully!');
    } catch (error) {
      toast.error('Failed to generate draft. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const sendEmail = () => {
    if (!draft) return;
    const mailtoLink = `mailto:aksad.dev.io@gmail.com?subject=${encodeURIComponent(`Contact from ${name}`)}&body=${encodeURIComponent(draft.email)}`;
    window.location.href = mailtoLink;
  };

  const sendWhatsApp = () => {
    if (!draft) return;
    const whatsappLink = `https://wa.me/8801616880684?text=${encodeURIComponent(draft.whatsapp)}`;
    window.open(whatsappLink, '_blank');
  };

  const purposes = [
    { value: 'collaboration', label: 'Collaboration' },
    { value: 'hiring', label: 'Hiring Opportunity' },
    { value: 'freelance', label: 'Freelance Project' },
    { value: 'general', label: 'General Inquiry' },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-gradient-to-b from-background to-card/20">
      <div className="container max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Let's connect and create something amazing together.
          </p>
        </div>

        {/* Contact form and draft generator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form section */}
          <div className="glass rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>

            <div className="space-y-6">
              {/* Name input */}
              <div>
                <label className="block text-sm font-medium mb-2">Your Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:outline-none transition-smooth"
                />
              </div>

              {/* Purpose select */}
              <div>
                <label className="block text-sm font-medium mb-2">Purpose of Contact *</label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value as ContactPurpose)}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:outline-none transition-smooth"
                >
                  <option value="">Select a purpose...</option>
                  {purposes.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message input */}
              <div>
                <label className="block text-sm font-medium mb-2">Additional Details</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me more about your project or opportunity..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-accent focus:outline-none transition-smooth resize-none"
                />
              </div>

              {/* Generate button */}
              <Button
                onClick={handleGenerateDraft}
                disabled={loading || !purpose || !name}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold transition-smooth"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" size={18} />
                    Generating...
                  </>
                ) : (
                  'Generate Message Draft'
                )}
              </Button>
            </div>
          </div>

          {/* Draft preview section */}
          <div className="glass rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-6">Message Preview</h3>

            {draft ? (
              <div className="space-y-6">
                {/* Email draft */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Mail size={20} className="text-accent" />
                    <span className="font-semibold">Email Draft</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 mb-3 max-h-32 overflow-y-auto">
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">{draft.email}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(draft.email, 'email')}
                      className="flex-1"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check size={16} className="mr-1" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={16} className="mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={sendEmail}
                      className="flex-1 bg-accent hover:bg-accent/90"
                    >
                      <Mail size={16} className="mr-1" />
                      Send
                    </Button>
                  </div>
                </div>

                {/* WhatsApp draft */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MessageCircle size={20} className="text-accent" />
                    <span className="font-semibold">WhatsApp Draft</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 mb-3 max-h-32 overflow-y-auto">
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">{draft.whatsapp}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(draft.whatsapp, 'whatsapp')}
                      className="flex-1"
                    >
                      {copiedField === 'whatsapp' ? (
                        <>
                          <Check size={16} className="mr-1" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={16} className="mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={sendWhatsApp}
                      className="flex-1 bg-accent hover:bg-accent/90"
                    >
                      <MessageCircle size={16} className="mr-1" />
                      Send
                    </Button>
                  </div>
                </div>

                {/* Direct contact info */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-foreground/60 mb-3">Or reach out directly:</p>
                  <div className="space-y-2">
                    <a
                      href="mailto:aksad.dev.io@gmail.com"
                      className="block text-accent hover:text-accent/80 transition-smooth"
                    >
                      📧 aksad.dev.io@gmail.com
                    </a>
                    <a
                      href="https://wa.me/8801616880684"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-accent hover:text-accent/80 transition-smooth"
                    >
                      💬 +880 161 688 0684
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full min-h-96 text-center">
                <Mail size={48} className="text-foreground/30 mb-4" />
                <p className="text-foreground/60">
                  Fill in the form and generate a personalized message draft to get started.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Direct contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <a
            href="mailto: aksad.dev.io@gmail.com"
            className="glass rounded-lg p-6 hover:bg-card/80 transition-smooth group"
          >
            <Mail size={32} className="text-accent mb-4 group-hover:scale-110 transition-smooth" />
            <h4 className="font-bold mb-2">Email</h4>
            <p className="text-foreground/70 text-sm">aksad.dev.io@gmail.com</p>
          </a>

          <a
            href="https://wa.me/8801616880684"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-lg p-6 hover:bg-card/80 transition-smooth group"
          >
            <MessageCircle size={32} className="text-accent mb-4 group-hover:scale-110 transition-smooth" />
            <h4 className="font-bold mb-2" style={{fontSize: '18px'}}>WhatsApp</h4>
            <p className="text-foreground/70 text-sm"></p>
          </a>
        </div>
      </div>
    </section>
  );
}
