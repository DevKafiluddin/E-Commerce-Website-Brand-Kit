import {r as n, u as o, j as e, L as s} from "./index-DjW1YP4p.js";
function d() {
    const [i,r] = n.useState(!1)
      , l = o();
    n.useEffect( () => {
        const a = () => {
            r(window.scrollY > 50)
        }
        ;
        return window.addEventListener("scroll", a),
        () => window.removeEventListener("scroll", a)
    }
    , []);
    const t = [{
        name: "Shop",
        path: "/shop"
    }, {
        name: "Science",
        path: "/science"
    }, {
        name: "About",
        path: "/about"
    }, {
        name: "Contact",
        path: "/contact"
    }];
    return e.jsx("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${i ? "bg-white shadow-sm" : "bg-transparent"}`,
        children: e.jsx("div", {
            className: "max-w-[1920px] mx-auto px-8 py-5",
            children: e.jsxs("div", {
                className: "flex items-center justify-between",
                children: [e.jsxs(s, {
                    to: "/",
                    className: "flex items-center gap-3 cursor-pointer group",
                    children: [e.jsx("div", {
                        className: "w-10 h-10 flex items-center justify-center",
                        children: e.jsx("i", {
                            className: "ri-flask-line text-3xl text-[#1E1E1E] group-hover:text-[#A8B8B0] transition-colors"
                        })
                    }), e.jsx("span", {
                        className: `text-2xl font-serif font-medium ${i ? "text-[#1E1E1E]" : "text-white"} group-hover:text-[#A8B8B0] transition-colors whitespace-nowrap`,
                        children: "PEPTIDE"
                    })]
                }), e.jsx("div", {
                    className: "flex items-center gap-10",
                    children: t.map(a => e.jsx(s, {
                        to: a.path,
                        className: `text-sm font-light tracking-wide transition-colors cursor-pointer whitespace-nowrap ${i ? "text-[#1E1E1E] hover:text-[#A8B8B0]" : "text-white hover:text-[#A8B8B0]"} ${l.pathname === a.path ? "font-medium" : ""}`,
                        children: a.name
                    }, a.path))
                }), e.jsxs("div", {
                    className: "flex items-center gap-6",
                    children: [e.jsx("button", {
                        className: `text-sm font-light transition-colors cursor-pointer whitespace-nowrap ${i ? "text-[#1E1E1E] hover:text-[#A8B8B0]" : "text-white hover:text-[#A8B8B0]"}`,
                        children: "Account"
                    }), e.jsx("button", {
                        className: "w-10 h-10 rounded-full bg-[#A8B8B0] flex items-center justify-center hover:bg-[#8A9B93] transition-colors cursor-pointer",
                        children: e.jsx("i", {
                            className: "ri-shopping-cart-line text-white text-lg"
                        })
                    })]
                })]
            })
        })
    })
}
function x() {
    const [i,r] = n.useState("")
      , l = t => {
        t.preventDefault(),
        console.log("Footer newsletter:", i)
    }
    ;
    return e.jsxs("footer", {
        className: "relative bg-[#1E1E1E] rounded-t-3xl mt-20 overflow-hidden",
        children: [e.jsx("div", {
            className: "absolute bottom-0 left-1/2 -translate-x-1/2 text-[180px] font-serif font-extralight text-white/3 leading-none pointer-events-none whitespace-nowrap",
            children: "PEPTIDE"
        }), e.jsxs("div", {
            className: "relative z-10 max-w-7xl mx-auto px-16 py-20",
            children: [e.jsxs("div", {
                className: "grid grid-cols-12 gap-12 mb-16",
                children: [e.jsx("div", {
                    className: "col-span-4",
                    children: e.jsxs("h3", {
                        className: "text-4xl font-serif text-white leading-tight mb-8",
                        children: ["Experience", e.jsx("br", {}), "Clinical Luxury"]
                    })
                }), e.jsxs("div", {
                    className: "col-span-2",
                    children: [e.jsx("h4", {
                        className: "text-white font-medium mb-6 text-sm uppercase tracking-wider",
                        children: "Shop"
                    }), e.jsxs("ul", {
                        className: "space-y-4",
                        children: [e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/shop",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "All Products"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/shop?filter=bestsellers",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Bestsellers"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/shop?filter=new",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "New Arrivals"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/peptide-guide",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Peptide Guide"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/gift-sets",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Gift Sets"
                            })
                        })]
                    })]
                }), e.jsxs("div", {
                    className: "col-span-2",
                    children: [e.jsx("h4", {
                        className: "text-white font-medium mb-6 text-sm uppercase tracking-wider",
                        children: "Company"
                    }), e.jsxs("ul", {
                        className: "space-y-4",
                        children: [e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/about",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "About"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/science",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Science"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/reviews",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Reviews"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/contact",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "Contact"
                            })
                        }), e.jsx("li", {
                            children: e.jsx(s, {
                                to: "/faq",
                                className: "text-gray-400 text-sm hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                                children: "FAQ"
                            })
                        })]
                    })]
                }), e.jsxs("div", {
                    className: "col-span-4",
                    children: [e.jsx("h4", {
                        className: "text-white font-medium mb-3 text-sm uppercase tracking-wider",
                        children: "Stay Informed"
                    }), e.jsx("p", {
                        className: "text-gray-400 text-sm mb-6",
                        children: "Clinical insights + exclusive access"
                    }), e.jsxs("form", {
                        onSubmit: l,
                        className: "flex items-center gap-0",
                        children: [e.jsx("input", {
                            type: "email",
                            value: i,
                            onChange: t => r(t.target.value),
                            placeholder: "Your email",
                            className: "flex-1 px-5 py-3 bg-transparent border border-white/20 rounded-l-full focus:outline-none focus:border-[#A8B8B0] text-white placeholder:text-gray-500 text-sm",
                            required: !0
                        }), e.jsx("button", {
                            type: "submit",
                            className: "w-12 h-12 bg-white text-[#1E1E1E] rounded-full flex items-center justify-center hover:bg-[#A8B8B0] hover:text-white transition-colors -ml-6 cursor-pointer whitespace-nowrap",
                            children: e.jsx("i", {
                                className: "ri-arrow-right-line text-lg"
                            })
                        })]
                    })]
                })]
            }), e.jsx("div", {
                className: "pt-8 border-t border-[#A8B8B0]/20",
                children: e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [e.jsxs("div", {
                        className: "text-gray-500 text-xs",
                        children: ["© 2025 Peptide Skincare. All rights reserved. | ", e.jsx("a", {
                            href: "https://readdy.ai/?ref=logo",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "hover:text-white transition-colors cursor-pointer whitespace-nowrap",
                            children: "Powered by Readdy"
                        })]
                    }), e.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [e.jsx("i", {
                            className: "ri-visa-line text-2xl text-gray-600"
                        }), e.jsx("i", {
                            className: "ri-mastercard-line text-2xl text-gray-600"
                        }), e.jsx("i", {
                            className: "ri-paypal-line text-2xl text-gray-600"
                        }), e.jsx("i", {
                            className: "ri-bank-card-line text-2xl text-gray-600"
                        })]
                    })]
                })
            })]
        })]
    })
}
function p() {
    const [i,r] = n.useState("")
      , l = t => {
        t.preventDefault(),
        console.log("Newsletter signup:", i)
    }
    ;
    return e.jsxs("div", {
        className: "min-h-screen bg-[#F9FAFB]",
        children: [e.jsx(d, {}), e.jsxs("section", {
            className: "relative mx-8 mt-8 mb-16 h-[90vh] rounded-3xl overflow-hidden",
            children: [e.jsx("img", {
                src: "https://readdy.ai/api/search-image?query=extreme-macro-close-up-of-translucent-peptide-serum-droplet-with-molecular-structure-visible-inside-soft-clinical-blue-grey-gradient-background-scientific-beauty-photography-high-end-skincare-aesthetic-clean-minimalist-composition-professional-laboratory-lighting-crystal-clear-liquid-texture&width=1920&height=1080&seq=hero001&orientation=landscape",
                alt: "Peptide Serum Hero",
                className: "absolute inset-0 w-full h-full object-cover object-center"
            }), e.jsx("div", {
                className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"
            }), e.jsxs("div", {
                className: "relative h-full flex flex-col items-center justify-center text-center px-8 w-full",
                children: [e.jsx("div", {
                    className: "inline-block px-6 py-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm mb-6",
                    children: e.jsx("span", {
                        className: "text-white text-xs uppercase tracking-widest font-light",
                        children: "Clinically-Proven Peptide Technology"
                    })
                }), e.jsxs("h1", {
                    className: "text-7xl font-serif font-medium text-white mb-6 leading-tight max-w-4xl",
                    children: ["Science-Backed", e.jsx("br", {}), "Skin Transformation"]
                }), e.jsx("p", {
                    className: "text-lg text-white/85 font-light mb-10 max-w-2xl",
                    children: "Dermatologist-formulated peptide complexes for visible results"
                }), e.jsxs(s, {
                    to: "/shop",
                    className: "inline-flex items-center gap-3 px-10 py-4 bg-[#1E1E1E] text-white rounded-full hover:bg-[#2E2E2E] transition-all duration-300 whitespace-nowrap cursor-pointer",
                    children: [e.jsx("span", {
                        className: "font-medium",
                        children: "Explore Formulations"
                    }), e.jsx("i", {
                        className: "ri-arrow-right-line text-xl"
                    })]
                })]
            })]
        }), e.jsx("section", {
            className: "bg-white py-20",
            children: e.jsx("div", {
                className: "max-w-6xl mx-auto px-8",
                children: e.jsxs("div", {
                    className: "grid grid-cols-3 gap-16",
                    children: [e.jsxs("div", {
                        className: "text-center",
                        children: [e.jsx("div", {
                            className: "w-12 h-12 mx-auto mb-4 flex items-center justify-center",
                            children: e.jsx("i", {
                                className: "ri-flask-line text-4xl text-[#A8B8B0]"
                            })
                        }), e.jsx("div", {
                            className: "text-4xl font-bold text-[#1E1E1E] mb-2",
                            children: "98%"
                        }), e.jsx("div", {
                            className: "text-sm text-gray-500",
                            children: "Visible improvement in 4 weeks"
                        })]
                    }), e.jsxs("div", {
                        className: "text-center",
                        children: [e.jsx("div", {
                            className: "w-12 h-12 mx-auto mb-4 flex items-center justify-center",
                            children: e.jsx("i", {
                                className: "ri-shield-check-line text-4xl text-[#A8B8B0]"
                            })
                        }), e.jsx("div", {
                            className: "text-4xl font-bold text-[#1E1E1E] mb-2",
                            children: "100%"
                        }), e.jsx("div", {
                            className: "text-sm text-gray-500",
                            children: "Dermatologist-tested formulas"
                        })]
                    }), e.jsxs("div", {
                        className: "text-center",
                        children: [e.jsx("div", {
                            className: "w-12 h-12 mx-auto mb-4 flex items-center justify-center",
                            children: e.jsx("i", {
                                className: "ri-leaf-line text-4xl text-[#A8B8B0]"
                            })
                        }), e.jsx("div", {
                            className: "text-4xl font-bold text-[#1E1E1E] mb-2",
                            children: "0"
                        }), e.jsx("div", {
                            className: "text-sm text-gray-500",
                            children: "Harmful ingredients or parabens"
                        })]
                    })]
                })
            })
        }), e.jsx("section", {
            className: "bg-[#E8E3DC] py-32",
            children: e.jsxs("div", {
                className: "max-w-7xl mx-auto px-8",
                children: [e.jsxs("div", {
                    className: "flex justify-between items-start mb-16",
                    children: [e.jsx("h2", {
                        className: "text-5xl font-serif text-[#1E1E1E]",
                        children: "Clinical Essentials"
                    }), e.jsx("p", {
                        className: "text-gray-600 max-w-md text-right leading-relaxed",
                        children: "Our most powerful formulations, designed to target specific skin concerns with precision peptide technology."
                    })]
                }), e.jsxs("div", {
                    className: "grid grid-cols-3 gap-8",
                    children: [e.jsxs("div", {
                        className: "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer",
                        children: [e.jsxs("div", {
                            className: "relative",
                            children: [e.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=luxury-peptide-serum-bottle-on-soft-gradient-background-minimal-clean-aesthetic-professional-product-photography-anti-aging-skincare-elegant-glass-dropper-bottle-clinical-beauty-simple-backdrop-high-end-cosmetic&width=600&height=600&seq=prod001&orientation=squarish",
                                alt: "Advanced Peptide Serum",
                                className: "w-full h-80 object-cover"
                            }), e.jsxs("div", {
                                className: "absolute top-4 left-4 px-3 py-1 bg-[#A8B8B0] text-white text-xs uppercase tracking-wide rounded-full flex items-center gap-2 whitespace-nowrap",
                                children: [e.jsx("i", {
                                    className: "ri-star-line"
                                }), e.jsx("span", {
                                    children: "Barrier Repair"
                                })]
                            })]
                        }), e.jsxs("div", {
                            className: "p-6",
                            children: [e.jsx("h3", {
                                className: "text-2xl font-serif text-[#1E1E1E] mb-2",
                                children: "Advanced Peptide Serum"
                            }), e.jsx("p", {
                                className: "text-sm text-gray-500 uppercase tracking-wider mb-3",
                                children: "Matrixyl 3000 Complex"
                            }), e.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [e.jsx("span", {
                                    className: "text-xl font-semibold text-[#1E1E1E]",
                                    children: "$89"
                                }), e.jsx("button", {
                                    className: "px-6 py-2 border border-[#1E1E1E] text-[#1E1E1E] rounded-full hover:bg-[#1E1E1E] hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer",
                                    children: "Add to Cart"
                                })]
                            })]
                        })]
                    }), e.jsxs("div", {
                        className: "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer",
                        children: [e.jsxs("div", {
                            className: "relative",
                            children: [e.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=premium-peptide-cream-jar-on-soft-gradient-background-minimal-aesthetic-professional-skincare-photography-hydration-moisturizer-elegant-frosted-glass-container-clinical-luxury-beauty-simple-clean-backdrop&width=600&height=600&seq=prod002&orientation=squarish",
                                alt: "Hydrating Peptide Cream",
                                className: "w-full h-80 object-cover"
                            }), e.jsxs("div", {
                                className: "absolute top-4 left-4 px-3 py-1 bg-[#A8B8B0] text-white text-xs uppercase tracking-wide rounded-full flex items-center gap-2 whitespace-nowrap",
                                children: [e.jsx("i", {
                                    className: "ri-drop-line"
                                }), e.jsx("span", {
                                    children: "Deep Hydration"
                                })]
                            })]
                        }), e.jsxs("div", {
                            className: "p-6",
                            children: [e.jsx("h3", {
                                className: "text-2xl font-serif text-[#1E1E1E] mb-2",
                                children: "Hydrating Peptide Cream"
                            }), e.jsx("p", {
                                className: "text-sm text-gray-500 uppercase tracking-wider mb-3",
                                children: "Copper Peptide Blend"
                            }), e.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [e.jsx("span", {
                                    className: "text-xl font-semibold text-[#1E1E1E]",
                                    children: "$76"
                                }), e.jsx("button", {
                                    className: "px-6 py-2 border border-[#1E1E1E] text-[#1E1E1E] rounded-full hover:bg-[#1E1E1E] hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer",
                                    children: "Add to Cart"
                                })]
                            })]
                        })]
                    }), e.jsxs("div", {
                        className: "bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer",
                        children: [e.jsxs("div", {
                            className: "relative",
                            children: [e.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=elegant-peptide-eye-cream-tube-on-soft-gradient-background-minimal-clean-aesthetic-professional-beauty-photography-anti-aging-eye-treatment-sleek-packaging-clinical-luxury-skincare-simple-backdrop&width=600&height=600&seq=prod003&orientation=squarish",
                                alt: "Renewal Eye Treatment",
                                className: "w-full h-80 object-cover"
                            }), e.jsxs("div", {
                                className: "absolute top-4 left-4 px-3 py-1 bg-[#A8B8B0] text-white text-xs uppercase tracking-wide rounded-full flex items-center gap-2 whitespace-nowrap",
                                children: [e.jsx("i", {
                                    className: "ri-eye-line"
                                }), e.jsx("span", {
                                    children: "Anti-Aging"
                                })]
                            })]
                        }), e.jsxs("div", {
                            className: "p-6",
                            children: [e.jsx("h3", {
                                className: "text-2xl font-serif text-[#1E1E1E] mb-2",
                                children: "Renewal Eye Treatment"
                            }), e.jsx("p", {
                                className: "text-sm text-gray-500 uppercase tracking-wider mb-3",
                                children: "Argireline Peptide"
                            }), e.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [e.jsx("span", {
                                    className: "text-xl font-semibold text-[#1E1E1E]",
                                    children: "$68"
                                }), e.jsx("button", {
                                    className: "px-6 py-2 border border-[#1E1E1E] text-[#1E1E1E] rounded-full hover:bg-[#1E1E1E] hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer",
                                    children: "Add to Cart"
                                })]
                            })]
                        })]
                    })]
                })]
            })
        }), e.jsx("section", {
            className: "bg-white py-36",
            children: e.jsx("div", {
                className: "max-w-7xl mx-auto px-8",
                children: e.jsxs("div", {
                    className: "grid grid-cols-5 gap-16 items-center",
                    children: [e.jsxs("div", {
                        className: "col-span-2 relative",
                        children: [e.jsx("div", {
                            className: "text-[120px] font-serif font-extralight text-[#1E1E1E]/5 absolute -top-16 -left-8 leading-none",
                            children: "PEPTIDES"
                        }), e.jsxs("div", {
                            className: "relative z-10",
                            children: [e.jsx("h2", {
                                className: "text-5xl font-serif text-[#1E1E1E] mb-8",
                                children: "The Science"
                            }), e.jsx("p", {
                                className: "text-gray-600 leading-relaxed mb-6",
                                children: "Peptides are short chains of amino acids that act as building blocks of proteins like collagen, elastin, and keratin. These proteins are the foundation of your skin and are responsible for its texture, strength, and resilience."
                            }), e.jsx("p", {
                                className: "text-gray-600 leading-relaxed mb-8",
                                children: "When applied topically, peptides work as messengers, signaling skin cells to perform specific functions such as building collagen or reducing inflammation, leading to visible improvements in skin health."
                            }), e.jsxs(s, {
                                to: "/science",
                                className: "inline-flex items-center gap-2 text-[#A8B8B0] hover:text-[#8A9B93] transition-colors cursor-pointer whitespace-nowrap",
                                children: [e.jsx("span", {
                                    className: "font-medium",
                                    children: "Learn More"
                                }), e.jsx("i", {
                                    className: "ri-arrow-right-line"
                                })]
                            })]
                        })]
                    }), e.jsx("div", {
                        className: "col-span-3",
                        children: e.jsxs("div", {
                            className: "bg-[#1E1E1E] rounded-3xl overflow-hidden relative h-[500px]",
                            children: [e.jsx("img", {
                                src: "https://readdy.ai/api/search-image?query=extreme-macro-photography-of-peptide-serum-texture-molecular-structure-visible-scientific-beauty-clinical-aesthetic-translucent-liquid-droplets-laboratory-precision-high-end-skincare-research-crystalline-formation-professional-lighting&width=900&height=600&seq=science001&orientation=landscape",
                                alt: "Peptide Science",
                                className: "w-full h-full object-cover opacity-90"
                            }), e.jsxs("div", {
                                className: "absolute bottom-8 left-8 text-white",
                                children: [e.jsx("p", {
                                    className: "text-xs uppercase tracking-widest mb-2 opacity-80",
                                    children: "Key Active Ingredients"
                                }), e.jsx("p", {
                                    className: "text-sm font-light",
                                    children: "Matrixyl 3000 • Argireline • Copper Peptides • Palmitoyl Tripeptide"
                                })]
                            })]
                        })
                    })]
                })
            })
        }), e.jsx("section", {
            className: "bg-[#FAFAFA] py-32",
            children: e.jsxs("div", {
                className: "max-w-7xl mx-auto px-8",
                children: [e.jsxs("div", {
                    className: "text-center mb-16",
                    children: [e.jsxs("div", {
                        className: "flex items-center justify-center gap-2 mb-4",
                        children: [e.jsx("div", {
                            className: "w-2 h-2 rounded-full bg-[#A8B8B0]"
                        }), e.jsx("span", {
                            className: "text-sm text-gray-500 uppercase tracking-wider",
                            children: "Proven Results"
                        })]
                    }), e.jsx("h2", {
                        className: "text-6xl font-serif text-[#1E1E1E] mb-4",
                        children: "Trusted by Skin Experts"
                    }), e.jsx("p", {
                        className: "text-lg text-gray-500 max-w-2xl mx-auto",
                        children: "Real results from dermatologists, estheticians, and skincare enthusiasts"
                    })]
                }), e.jsx("div", {
                    className: "grid grid-cols-3 gap-6",
                    children: [{
                        stars: 5,
                        title: "Remarkable peptide formulation",
                        text: "As a dermatologist, I'm impressed by the clinical efficacy of these peptide complexes. My patients have seen significant improvements in skin texture and firmness within weeks.",
                        name: "Dr. Sarah Mitchell",
                        role: "Dermatologist",
                        image: "https://readdy.ai/api/search-image?query=professional-female-dermatologist-portrait-confident-smile-white-lab-coat-clinical-setting-medical-expert-headshot-clean-background-natural-lighting-trustworthy-healthcare-professional-beauty-specialist&width=200&height=200&seq=expert001&orientation=squarish"
                    }, {
                        stars: 5,
                        title: "Game-changing for mature skin",
                        text: "The Advanced Peptide Serum has transformed my clients' skin. Fine lines are visibly reduced, and the overall skin quality has improved dramatically. A must-have in any routine.",
                        name: "Emily Chen",
                        role: "Licensed Esthetician",
                        image: "https://readdy.ai/api/search-image?query=professional-asian-female-esthetician-portrait-warm-smile-spa-uniform-beauty-clinic-setting-skincare-expert-headshot-clean-background-natural-lighting-trustworthy-beauty-professional&width=200&height=200&seq=expert002&orientation=squarish"
                    }, {
                        stars: 5,
                        title: "Science that actually works",
                        text: "I've tried countless peptide products, but this brand delivers on its promises. The formulations are clean, effective, and backed by real science. My skin has never looked better.",
                        name: "Jessica Rodriguez",
                        role: "Skincare Enthusiast",
                        image: "https://readdy.ai/api/search-image?query=professional-latina-woman-portrait-confident-smile-modern-casual-attire-clean-background-natural-lighting-beauty-enthusiast-headshot-trustworthy-skincare-advocate-glowing-healthy-skin&width=200&height=200&seq=expert003&orientation=squarish"
                    }, {
                        stars: 5,
                        title: "Professional-grade results",
                        text: "The Hydrating Peptide Cream is now a staple in my practice. It provides deep hydration while supporting the skin barrier. My patients love the luxurious texture and visible results.",
                        name: "Dr. Michael Park",
                        role: "Cosmetic Dermatologist",
                        image: "https://readdy.ai/api/search-image?query=professional-asian-male-dermatologist-portrait-confident-smile-white-lab-coat-clinical-setting-medical-expert-headshot-clean-background-natural-lighting-trustworthy-cosmetic-doctor&width=200&height=200&seq=expert004&orientation=squarish"
                    }, {
                        stars: 5,
                        title: "Gentle yet powerful",
                        text: "Even my most sensitive-skinned clients can use these products without irritation. The peptide technology is sophisticated, and the results speak for themselves.",
                        name: "Amanda Foster",
                        role: "Spa Director",
                        image: "https://readdy.ai/api/search-image?query=professional-female-spa-director-portrait-warm-smile-elegant-spa-attire-wellness-setting-beauty-expert-headshot-clean-background-natural-lighting-trustworthy-spa-professional&width=200&height=200&seq=expert005&orientation=squarish"
                    }, {
                        stars: 5,
                        title: "Investment in skin health",
                        text: "After 8 weeks of consistent use, my skin's elasticity and tone have improved significantly. The science-backed approach gives me confidence in what I'm applying to my skin.",
                        name: "David Thompson",
                        role: "Skincare Advocate",
                        image: "https://readdy.ai/api/search-image?query=professional-male-portrait-confident-smile-modern-casual-attire-clean-background-natural-lighting-skincare-advocate-headshot-trustworthy-healthy-glowing-skin-wellness-enthusiast&width=200&height=200&seq=expert006&orientation=squarish"
                    }].map( (t, a) => e.jsxs("div", {
                        className: "bg-white rounded-xl p-8 shadow-sm",
                        children: [e.jsx("div", {
                            className: "flex gap-1 mb-4",
                            children: [...Array(t.stars)].map( (h, c) => e.jsx("i", {
                                className: "ri-star-fill text-[#A8B8B0] text-lg"
                            }, c))
                        }), e.jsx("h4", {
                            className: "text-lg font-semibold text-[#1E1E1E] mb-3",
                            children: t.title
                        }), e.jsx("p", {
                            className: "text-gray-600 text-sm leading-relaxed mb-6",
                            children: t.text
                        }), e.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [e.jsx("div", {
                                className: "w-12 h-12 rounded-full overflow-hidden flex-shrink-0",
                                children: e.jsx("img", {
                                    src: t.image,
                                    alt: t.name,
                                    className: "w-full h-full object-cover"
                                })
                            }), e.jsxs("div", {
                                children: [e.jsx("div", {
                                    className: "font-semibold text-[#1E1E1E] text-sm",
                                    children: t.name
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-500",
                                    children: t.role
                                })]
                            })]
                        })]
                    }, a))
                })]
            })
        }), e.jsx("section", {
            className: "bg-[#E8E3DC] py-24",
            children: e.jsxs("div", {
                className: "max-w-2xl mx-auto px-8 text-center",
                children: [e.jsx("h2", {
                    className: "text-5xl font-serif text-[#1E1E1E] mb-4",
                    children: "Join the Peptide Community"
                }), e.jsx("p", {
                    className: "text-gray-600 mb-8",
                    children: "Early access to launches + expert skincare insights"
                }), e.jsxs("form", {
                    onSubmit: l,
                    className: "flex items-center justify-center gap-0 max-w-md mx-auto",
                    children: [e.jsx("input", {
                        type: "email",
                        value: i,
                        onChange: t => r(t.target.value),
                        placeholder: "Your email",
                        className: "flex-1 px-6 py-4 bg-white/50 border border-[#1E1E1E]/20 rounded-l-full focus:outline-none focus:border-[#A8B8B0] text-[#1E1E1E] placeholder:text-gray-400",
                        required: !0
                    }), e.jsx("button", {
                        type: "submit",
                        className: "w-14 h-14 bg-[#A8B8B0] text-white rounded-full flex items-center justify-center hover:bg-[#8A9B93] transition-colors -ml-7 cursor-pointer whitespace-nowrap",
                        children: e.jsx("i", {
                            className: "ri-arrow-right-line text-xl"
                        })
                    })]
                })]
            })
        }), e.jsx("section", {
            className: "bg-white py-16",
            children: e.jsxs("div", {
                className: "max-w-7xl mx-auto px-8",
                children: [e.jsx("div", {
                    className: "text-center mb-8",
                    children: e.jsx("p", {
                        className: "text-sm uppercase tracking-widest text-gray-500",
                        children: "Follow @peptidebrand"
                    })
                }), e.jsx("div", {
                    className: "flex gap-3 overflow-x-auto pb-4 scrollbar-hide",
                    children: [1, 2, 3, 4, 5, 6, 7, 8].map(t => e.jsx("div", {
                        className: "flex-shrink-0 w-52 h-52 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity",
                        children: e.jsx("img", {
                            // src: `https://readdy.ai/api/search-image?query=instagram-style-peptide-skincare-flatlay-minimal-aesthetic-clean-beauty-photography-product-styling-elegant-composition-clinical-luxury-brand-social-media-content-professional-lighting-simple-background&width=400&height=400&seq=insta00${t}&orientation=squarish`,
                            alt: `Instagram ${t}`,
                            className: "w-full h-full object-cover"
                        })
                    }, t))
                })]
            })
        }), e.jsx(x, {})]
    })
}
export {p as default};
//# sourceMappingURL=page-DsJXWdmu.js.map
