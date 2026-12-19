import { motion } from 'framer-motion';
import { useState, useEffect, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const DRAFT_KEY = 'contact_draft';
const emptyForm = { name: '', email: '', message: '' };

// A half-written message survives a trip to another page (this tab only).
const loadDraft = () => {
    try {
        return { ...emptyForm, ...JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') };
    } catch {
        return emptyForm;
    }
};

const profiles = [
    { icon: 'fab fa-linkedin-in', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jhrahman/' },
    { icon: 'fab fa-github', label: 'GitHub', url: 'https://github.com/jhrahman' },
    { icon: 'fab fa-facebook-f', label: 'Facebook', url: 'https://www.facebook.com/jhrahman62/' },
];

const Contact = () => {
    const [formData, setFormData] = useState(loadDraft);
    // Hidden from people; bots that fill every field give themselves away.
    const [trap, setTrap] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(formData)); } catch { /* storage blocked */ }
    }, [formData]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (trap) {
            setFormData(emptyForm);
            return;
        }
        setIsSubmitting(true);
        setErrorMessage('');

        try {
            await emailjs.send(
                'service_79rgt2a',
                'template_5zw7b14',
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                    to_name: 'Jahidur Rahman'
                },
                'QqxYsCendMbsUM64D'
            );

            setShowSuccess(true);
            setFormData(emptyForm);

            setTimeout(() => {
                setShowSuccess(false);
            }, 6000);
        } catch (error) {
            console.error('Error sending email:', error);
            setErrorMessage("Something went wrong and your message wasn't sent. Please try again in a moment.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <motion.div
            className="page contact-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container">
                <motion.h1
                    className="page-title gradient-text"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    Get In Touch
                </motion.h1>

                <motion.p
                    className="contact-subtitle"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Write to me about work, collaboration, or just to say hello.
                </motion.p>

                <motion.div
                    className="contact-container"
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <form className="contact-form glass-effect" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="company_website"
                            className="form-trap"
                            value={trap}
                            onChange={(e) => setTrap(e.target.value)}
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden="true"
                        />

                        <div className="form-group">
                            <label htmlFor="name">
                                <i className="fas fa-user"></i> Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                autoComplete="name"
                                placeholder="Your name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">
                                <i className="fas fa-envelope"></i> Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                autoComplete="email"
                                placeholder="you@company.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">
                                <i className="fas fa-comment-dots"></i> Your Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                placeholder="Your message here..."
                                rows={6}
                            />
                        </div>

                        <motion.button
                            type="submit"
                            className="submit-btn"
                            disabled={isSubmitting}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isSubmitting ? (
                                <>
                                    <i className="fas fa-spinner fa-spin"></i> Sending...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-paper-plane"></i> Send Message
                                </>
                            )}
                        </motion.button>
                    </form>

                    <aside className="contact-aside" aria-label="Other ways to reach me">
                        <h2>Elsewhere</h2>
                        <ul>
                            {profiles.map((p) => (
                                <li key={p.label}>
                                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                                        <i className={p.icon} aria-hidden="true"></i>
                                        {p.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p>Based in Dhaka, Bangladesh (UTC+6).</p>
                    </aside>

                    {showSuccess && (
                        <motion.div
                            className="toast toast-success"
                            role="status"
                            initial={{ opacity: 0, y: 12, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        >
                            <span className="toast-icon" aria-hidden="true">
                                <i className="fas fa-check"></i>
                            </span>
                            <span className="toast-text">Message sent! I'll get back to you soon.</span>
                        </motion.div>
                    )}

                    {errorMessage && (
                        <motion.div
                            className="toast toast-error"
                            role="alert"
                            initial={{ opacity: 0, y: 12, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        >
                            <span className="toast-icon" aria-hidden="true">
                                <i className="fas fa-exclamation"></i>
                            </span>
                            <span className="toast-text">{errorMessage}</span>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Contact;
