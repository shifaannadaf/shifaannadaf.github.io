import React, { useState, useEffect } from 'react';

const App = () => {
    const [activeSection, setActiveSection] = useState('about');
    const [showResumeModal, setShowResumeModal] = useState(false);

    const resumeURL = '/resume.pdf';

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(sectionId);
        }
    };

    const openResume = () => {
        setShowResumeModal(true);
    };

    const closeResume = () => {
        setShowResumeModal(false);
    };

    // Handle ESC key to close modal and prevent body scroll
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && showResumeModal) {
                setShowResumeModal(false);
            }
        };

        if (showResumeModal) {
            document.addEventListener('keydown', handleEscape);
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [showResumeModal]);

    // Handle scroll to update active section
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['about', 'blogs'];
            const scrollPosition = window.scrollY + 150;

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        // Throttle scroll events for better performance
        let ticking = false;
        const throttledHandleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', throttledHandleScroll, { passive: true });
        return () => window.removeEventListener('scroll', throttledHandleScroll);
    }, []);

    const newsItems = [

        { date: 'Oct 27, 2025', content: 'Attended TechCrunch Disrupt in San Francisco.' },
        { date: 'Sept 08, 2025', content: 'Joined PMC(Product Management Club) at the IIT as an Executive Board Member.' },
        { date: 'Aug 18, 2025', content: 'Began MS in Computer Science at IIT Chicago.' }
    ];

    const blogPosts = [
        { date: 'Dec 23, 2025', title: 'Identity and Access Management: The Foundation of Modern Security', link: 'https://medium.com/@snadaf/identity-and-access-management-the-foundation-of-modern-security-17846e295819' }

    ];



    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#ffffff',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            color: '#1a1a1a'
        }}>
            {/* Navigation */}
            <nav style={{
                position: 'sticky',
                top: 0,
                backgroundColor: '#ffffff',
                borderBottom: '1px solid #e5e7eb',
                zIndex: 50,
                padding: '16px 0',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    padding: '0 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <button
                        onClick={() => scrollToSection('about')}
                        aria-label="Go to top"
                        style={{
                            fontSize: '16px',
                            fontWeight: '500',
                            color: '#1a1a1a',
                            textDecoration: 'none',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0
                        }}
                    >
                        Shifaa Nadaf
                    </button>
                    <ul style={{
                        display: 'flex',
                        gap: '24px',
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                        alignItems: 'center',
                        flexWrap: 'wrap'
                    }}>
                        {[
                            { id: 'about', label: 'about' },
                            { id: 'blogs', label: 'blogs' }
                        ].map((section) => (
                            <li key={section.id}>
                                <button
                                    onClick={() => scrollToSection(section.id)}
                                    aria-label={`Go to ${section.label} section`}
                                    aria-current={activeSection === section.id ? 'page' : undefined}
                                    style={{
                                        fontSize: '15px',
                                        color: activeSection === section.id ? '#1a1a1a' : '#6b7280',
                                        fontWeight: activeSection === section.id ? '500' : '400',
                                        backgroundColor: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'color 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
                                    onMouseLeave={(e) => e.target.style.color = activeSection === section.id ? '#1a1a1a' : '#6b7280'}
                                >
                                    {section.label}
                                </button>
                            </li>
                        ))}
                        <li>
                            <button
                                onClick={openResume}
                                aria-label="View resume"
                                style={{
                                    fontSize: '15px',
                                    color: '#6b7280',
                                    fontWeight: '400',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'color 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
                                onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                            >
                                resume
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>

            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
                {/* Hero Section */}
                <section id="about" style={{ margin: '48px 0' }}>
                    <div style={{
                        display: 'flex',
                        gap: '40px',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        justifyContent: 'center'
                    }}>
                        <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                            <h1 style={{
                                fontSize: 'clamp(28px, 5vw, 36px)',
                                fontWeight: '700',
                                marginBottom: '12px',
                                color: '#1a1a1a'
                            }}>
                                Shifaa Nazeersaheb Nadaf
                            </h1>
                            <p style={{
                                fontSize: '16px',
                                color: '#6b7280',
                                marginBottom: '24px'
                            }}>
                                MS CS Grad Student • <a href="https://www.iit.edu/" target="_blank" rel="noopener noreferrer" style={{
                                color: '#3b82f6',
                                textDecoration: 'none'
                            }}>Illinois Institute of Technology</a>
                            </p>
                            <div style={{
                                fontSize: '15px',
                                lineHeight: '1.7',
                                color: '#374151'
                            }}>
                                <p style={{ marginBottom: '16px', textAlign: 'justify' }}>
                                    I’m passionate about building reliable, secure backend and full-stack systems that scale in the real world. I enjoy working on problems where system design, performance, and security intersect and where correctness truly matters.
                                </p>
                                <p style={{ marginBottom: '16px', textAlign: 'justify' }}>
                                    Before graduate school, I worked as a Software Engineer at Oracle, contributing to cloud and identity access management platforms used across hundreds of applications. My work focused on authentication, single sign-on, and access control, where I helped improve reliability, reduce authentication latency, and strengthen security for large-scale, regulated environments.
                                </p>
                                <p style={{ marginBottom: '16px' , textAlign: 'justify'}}>
                                    I also enjoy building complete systems from the ground up. I’ve designed and implemented microservices-based applications using Java, Spring Boot, PostgreSQL, Docker, and React, with an emphasis on clean APIs, testability, and thoughtful user experiences. I’m especially interested in distributed systems, cloud-native architectures, and secure API design.
                                </p>
                                <p style={{ marginBottom: '16px' , textAlign: 'justify'}}>
                                    I earned my bachelor’s degree in Information Science and Engineering from Visvesvaraya Technological University, where I developed a strong foundation in software engineering fundamentals. Outside of coursework and projects, I like documenting what I learn, experimenting with new tools, and continuously refining how systems are built and operated.
                                </p>

                            </div>
                        </div>
                        <img
                            src="/profile.jpg"
                            alt="Shifaa Nazeersaheb Nadaf"
                            style={{
                                width: '180px',
                                height: '180px',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '1px solid #e5e7eb',
                                flexShrink: 0,
                                margin: '0 auto'
                            }}
                        />
                    </div>
                </section>

                {/* News Section */}
                <section style={{ margin: '48px 0' }}>
                    <h2 style={{
                        fontSize: '20px',
                        fontWeight: '500',
                        color: '#1a1a1a',
                        marginBottom: '24px'
                    }}>
                        news
                    </h2>
                    <div>
                        {newsItems.map((item, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                width: '100%',
                                marginBottom: '20px',
                                gap: '8px'
                            }}>
                                <div style={{
                                    minWidth: '110px',
                                    flexShrink: 0,
                                    color: '#9ca3af',
                                    fontSize: '14px'
                                }}>
                                    {item.date}
                                </div>
                                <div style={{
                                    flex: '1 1 200px',
                                    color: '#4b5563',
                                    fontSize: '15px',
                                    lineHeight: '1.6'
                                }}>
                                    {item.content}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Latest Posts Section */}
                <section id="blogs" style={{ margin: '48px 0' }}>
                    <h2 style={{
                        fontSize: '20px',
                        fontWeight: '500',
                        color: '#1a1a1a',
                        marginBottom: '24px'
                    }}>
                        latest posts
                    </h2>
                    <div>
                        {blogPosts.map((post, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                width: '100%',
                                marginBottom: '20px',
                                gap: '8px'
                            }}>
                                <div style={{
                                    minWidth: '110px',
                                    flexShrink: 0,
                                    color: '#9ca3af',
                                    fontSize: '14px'
                                }}>
                                    {post.date}
                                </div>
                                <div style={{
                                    flex: '1 1 200px',
                                    fontSize: '15px',
                                    lineHeight: '1.6'
                                }}>
                                    <a
                                        href={post.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            color: '#3b82f6',
                                            textDecoration: 'none'
                                        }}
                                        onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                                        onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                                    >
                                        {post.title}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                

                {/* Footer */}
                <footer style={{
                    marginTop: '64px',
                    paddingTop: '24px',
                    paddingBottom: '24px',
                    borderTop: '1px solid #e5e7eb',
                    textAlign: 'center',
                    fontSize: '13px',
                    color: '#9ca3af'
                }}>
                    {/* Social Links */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '24px',
                        marginBottom: '20px'
                    }}>
                        {/* Email */}
                        <a
                            href="mailto:snadaf@hawk.illinoistech.edu"
                            style={{
                                color: '#6b7280',
                                transition: 'color 0.2s',
                                textDecoration: 'none'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
                            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                            title="Email"
                        >
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </a>

                        {/* GitHub */}
                        <a
                            href="https://github.com/shifaannadaf"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: '#6b7280',
                                transition: 'color 0.2s',
                                textDecoration: 'none'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
                            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                            title="GitHub"
                        >
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </a>

                        {/* LinkedIn */}
                        <a
                            href="https://www.linkedin.com/in/shifaannadaf/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: '#6b7280',
                                transition: 'color 0.2s',
                                textDecoration: 'none'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#1a1a1a'}
                            onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                            title="LinkedIn"
                        >
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                        </a>
                    </div>

                    <p>
                        © Copyright 2025 Shifaa Nazeersaheb Nadaf. Built with{' '}
                        <a href="https://reactjs.org/" style={{
                            color: '#3b82f6',
                            textDecoration: 'none'
                        }}>React</a>.
                    </p>
                    <p style={{ marginTop: '8px' }}>
                        Email and social media are the best ways to reach me.
                    </p>
                </footer>
            </div>

            {/* Resume Modal */}
            {showResumeModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="resume-modal-title"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        zIndex: 100,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}
                    onClick={closeResume}
                >
                    <div
                        style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '900px',
                            height: '90vh',
                            backgroundColor: '#ffffff',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeResume}
                            aria-label="Close resume modal"
                            style={{
                                position: 'absolute',
                                top: '16px',
                                right: '16px',
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                backgroundColor: '#f3f4f6',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 10,
                                transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#e5e7eb'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                        >
                            ×
                        </button>
                        <h2 id="resume-modal-title" style={{ display: 'none' }}>Resume</h2>

                        {/* PDF Viewer */}
                        <iframe
                            src={resumeURL}
                            style={{
                                width: '100%',
                                height: '100%',
                                border: 'none'
                            }}
                            title="Resume PDF Viewer"
                            loading="lazy"
                        />

                        {/* Download Link */}
                        <a
                            href={resumeURL}
                            download
                            style={{
                                position: 'absolute',
                                bottom: '16px',
                                right: '16px',
                                padding: '8px 16px',
                                backgroundColor: '#3b82f6',
                                color: '#ffffff',
                                textDecoration: 'none',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '500',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
                        >
                            Download Resume
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;