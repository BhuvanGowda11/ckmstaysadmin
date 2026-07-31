import React, { useState } from 'react';
import {
  Globe,
  Sliders,
  Image as ImageIcon,
  Plus,
  Trash2,
  Save,
  HelpCircle,
  FileText,
  Phone,
  Check,
  Sparkles
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { CMSContent, HeroSlide, FAQItem } from '../../types';

export const CMSContentTab: React.FC = () => {
  const { cms, updateCMS } = useAdmin();

  const [activeSubTab, setActiveSubTab] = useState<'hero' | 'about' | 'contact' | 'faqs' | 'legal'>('hero');
  const [editingCMS, setEditingCMS] = useState<CMSContent>(JSON.parse(JSON.stringify(cms)));
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();
    updateCMS(editingCMS);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddHeroSlide = () => {
    const newSlide: HeroSlide = {
      id: `hs-${Date.now()}`,
      headline: 'New Luxury Hero Banner',
      subtitle: 'Experience world-class hospitality.',
      imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
      ctaText: 'Explore Stays',
      ctaLink: '/resorts',
      active: true
    };
    setEditingCMS({
      ...editingCMS,
      heroSlides: [...editingCMS.heroSlides, newSlide]
    });
  };

  const handleRemoveHeroSlide = (id: string) => {
    setEditingCMS({
      ...editingCMS,
      heroSlides: editingCMS.heroSlides.filter(s => s.id !== id)
    });
  };

  const handleAddFAQ = () => {
    const newFaq: FAQItem = {
      id: `faq-${Date.now()}`,
      category: 'General',
      question: 'New Frequently Asked Question?',
      answer: 'Answer details here.'
    };
    setEditingCMS({
      ...editingCMS,
      faqs: [...editingCMS.faqs, newFaq]
    });
  };

  const handleRemoveFAQ = (id: string) => {
    setEditingCMS({
      ...editingCMS,
      faqs: editingCMS.faqs.filter(f => f.id !== id)
    });
  };

  return (
    <div className="space-y-6">
      {/* CMS Sub-navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'hero', label: 'Home Hero Banners' },
            { id: 'about', label: 'About Us & Story' },
            { id: 'contact', label: 'Contact & Socials' },
            { id: 'faqs', label: 'FAQs Management' },
            { id: 'legal', label: 'Privacy & Terms' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeSubTab === tab.id
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleSaveAll}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-1.5 transition-all shrink-0"
        >
          {saveSuccess ? (
            <>
              <Check className="w-4 h-4" /> Changes Published!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> Publish Website Changes
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-6">
        {/* Sub-tab 1: Hero Banners */}
        {activeSubTab === 'hero' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Hero Slider Banners</h3>
                <p className="text-xs text-slate-400">Configure public homepage carousel slides</p>
              </div>
              <button
                type="button"
                onClick={handleAddHeroSlide}
                className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Slide
              </button>
            </div>

            <div className="space-y-4">
              {editingCMS.heroSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">Slide #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveHeroSlide(slide.id)}
                      className="text-rose-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">Headline Text</label>
                      <input
                        type="text"
                        value={slide.headline}
                        onChange={e => {
                          const updated = [...editingCMS.heroSlides];
                          updated[idx].headline = e.target.value;
                          setEditingCMS({ ...editingCMS, heroSlides: updated });
                        }}
                        className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-1">Subtitle Text</label>
                      <input
                        type="text"
                        value={slide.subtitle}
                        onChange={e => {
                          const updated = [...editingCMS.heroSlides];
                          updated[idx].subtitle = e.target.value;
                          setEditingCMS({ ...editingCMS, heroSlides: updated });
                        }}
                        className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Background Image URL</label>
                    <input
                      type="url"
                      value={slide.imageUrl}
                      onChange={e => {
                        const updated = [...editingCMS.heroSlides];
                        updated[idx].imageUrl = e.target.value;
                        setEditingCMS({ ...editingCMS, heroSlides: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-800"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sub-tab 2: About Us */}
        {activeSubTab === 'about' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              About Us & Brand Story Editor
            </h3>

            <div>
              <label className="block font-semibold mb-1">Main Section Heading</label>
              <input
                type="text"
                value={editingCMS.aboutUs.heading}
                onChange={e =>
                  setEditingCMS({
                    ...editingCMS,
                    aboutUs: { ...editingCMS.aboutUs, heading: e.target.value }
                  })
                }
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Brand Story Paragraph</label>
              <textarea
                rows={4}
                value={editingCMS.aboutUs.story}
                onChange={e =>
                  setEditingCMS({
                    ...editingCMS,
                    aboutUs: { ...editingCMS.aboutUs, story: e.target.value }
                  })
                }
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div>
                <label className="block font-semibold mb-1">Established Year</label>
                <input
                  type="number"
                  value={editingCMS.aboutUs.establishedYear}
                  onChange={e =>
                    setEditingCMS({
                      ...editingCMS,
                      aboutUs: { ...editingCMS.aboutUs, establishedYear: Number(e.target.value) }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Happy Guests Count</label>
                <input
                  type="number"
                  value={editingCMS.aboutUs.happyGuestsCount}
                  onChange={e =>
                    setEditingCMS({
                      ...editingCMS,
                      aboutUs: { ...editingCMS.aboutUs, happyGuestsCount: Number(e.target.value) }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
          </div>
        )}

        {/* Sub-tab 3: Contact Details */}
        {activeSubTab === 'contact' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Contact Channels & Office Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Primary Phone</label>
                <input
                  type="text"
                  value={editingCMS.contactDetails.primaryPhone}
                  onChange={e =>
                    setEditingCMS({
                      ...editingCMS,
                      contactDetails: { ...editingCMS.contactDetails, primaryPhone: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Support Email</label>
                <input
                  type="email"
                  value={editingCMS.contactDetails.supportEmail}
                  onChange={e =>
                    setEditingCMS({
                      ...editingCMS,
                      contactDetails: { ...editingCMS.contactDetails, supportEmail: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Physical Office Address</label>
              <input
                type="text"
                value={editingCMS.contactDetails.officeAddress}
                onChange={e =>
                  setEditingCMS({
                    ...editingCMS,
                    contactDetails: { ...editingCMS.contactDetails, officeAddress: e.target.value }
                  })
                }
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        )}

        {/* Sub-tab 4: FAQs */}
        {activeSubTab === 'faqs' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h3>
              <button
                type="button"
                onClick={handleAddFAQ}
                className="px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add FAQ Item
              </button>
            </div>

            <div className="space-y-3">
              {editingCMS.faqs.map((faq, idx) => (
                <div key={faq.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-emerald-600">FAQ #{idx + 1}</span>
                    <button type="button" onClick={() => handleRemoveFAQ(faq.id)} className="text-rose-500">
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={e => {
                      const updated = [...editingCMS.faqs];
                      updated[idx].question = e.target.value;
                      setEditingCMS({ ...editingCMS, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 border rounded-lg bg-white dark:bg-slate-800 font-semibold"
                    placeholder="Question"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={e => {
                      const updated = [...editingCMS.faqs];
                      updated[idx].answer = e.target.value;
                      setEditingCMS({ ...editingCMS, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 border rounded-lg bg-white dark:bg-slate-800"
                    placeholder="Answer"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sub-tab 5: Legal */}
        {activeSubTab === 'legal' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
              Privacy Policy & Terms & Conditions
            </h3>

            <div>
              <label className="block font-semibold mb-1">Privacy Policy Document</label>
              <textarea
                rows={6}
                value={editingCMS.privacyPolicy}
                onChange={e => setEditingCMS({ ...editingCMS, privacyPolicy: e.target.value })}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Terms & Conditions</label>
              <textarea
                rows={6}
                value={editingCMS.termsConditions}
                onChange={e => setEditingCMS({ ...editingCMS, termsConditions: e.target.value })}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
