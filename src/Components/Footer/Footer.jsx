import { faGit, faGithub, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faX } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { useState } from "react";
function Footer({ onCategoryClick }) {
    const [email, setEmail] = useState("");
    const [done, setDone] = useState(false);

    function handleSubscribe(e) {
        e.preventDefault();
        if (!email.trim()) return;

        setDone(true);
        setEmail("");
    }
    return (
        <>
            <footer
                dir="rtl"
                className="bg-[#0b0b0c] text-neutral-300 border-t border-neutral-800/80"
            >
                <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-600 grid place-items-center text-white font-bold text-lg">
                                ع
                            </div>
                            <span className="text-xl font-bold text-white">عدسة</span>
                        </div>

                        <p className="text-sm leading-relaxed text-neutral-400 max-w-sm">
                            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
                            ونصائح عملية لتطوير مهاراتكم.
                        </p>

                        <div className="flex items-center gap-2.5 pt-1">
                            <span className='group group-hover:scale-105 hover:bg-amber-600 duration-300 border border-[#262626] p-3 rounded-xl flex items-center justify-center '><FontAwesomeIcon className='group-hover:text-white duration-300' icon={faX} /></span>
                            <span className='group group-hover:scale-105 hover:bg-amber-600 duration-300 border border-[#262626] p-3 rounded-xl flex items-center justify-center '><FontAwesomeIcon className='group-hover:text-white duration-300' icon={faGithub} /></span>
                            <span className='group group-hover:scale-105 hover:bg-amber-600 duration-300 border border-[#262626] p-3 rounded-xl flex items-center justify-center '><FontAwesomeIcon className='group-hover:text-white duration-300' icon={faLinkedin} /></span>
                            <span className='group group-hover:scale-105 hover:bg-amber-600 duration-300 border border-[#262626] p-3 rounded-xl flex items-center justify-center '><FontAwesomeIcon className='group-hover:text-white duration-300' icon={faYoutube} /></span>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                            استكشف
                            <span className="h-0.5 w-6 bg-orange-500 rounded-full" />
                        </h3>
                        <ul className="space-y-2.5 text-sm text-neutral-400">
                            <li>
                                <a href="#home" className="hover:text-orange-400 transition">
                                    الرئيسية
                                </a>
                            </li>
                            <li>
                                <a href="#blog" className="hover:text-orange-400 transition">
                                    المدونة
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="hover:text-orange-400 transition">
                                    من نحن
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                            التصنيفات
                            <span className="h-0.5 w-6 bg-orange-500 rounded-full" />
                        </h3>
                        <ul className="space-y-2.5 text-sm text-neutral-400">
                            {[
                                ["lighting", "إضاءة"],
                                ["portrait", "بورتريه"],
                                ["landscape", "مناظر طبيعية"],
                                ["techniques", "تقنيات"],
                            ].map(([id, label]) => (
                                <li key={id}>
                                    <button
                                        type="button"
                                        onClick={() => onCategoryClick?.(id)}
                                        className="hover:text-orange-400 transition cursor-pointer"
                                    >
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-4 space-y-4">
                        <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                            ابقى على اطلاع
                            <span className="h-0.5 w-6 bg-orange-500 rounded-full" />
                        </h3>
                        <p className="text-sm text-neutral-400 leading-relaxed">
                            اشترك للحصول على أحدث المقالات والتحديثات.
                        </p>

                        <form onSubmit={handleSubscribe} className="space-y-3">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="أدخل بريدك الإلكتروني"
                                className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 transition"
                            />
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-medium py-3 text-sm transition cursor-pointer"
                            >
                                اشترك
                            </button>
                        </form>

                        {done && (
                            <p className="text-xs text-orange-400">تم تسجيل اشتراكك بنجاح!</p>
                        )}
                    </div>
                </div>

                <div className="border-t border-neutral-800/80">
                    <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
                        <p>© 2026 عدسة. صنع بكل 🧡 جميع الحقوق محفوظة.</p>

                        <div className="flex items-center gap-6">
                            <a href="#privacy" className="hover:text-neutral-300 transition">
                                سياسة الخصوصية
                            </a>
                            <a href="#terms" className="hover:text-neutral-300 transition">
                                شروط الخدمة
                            </a>
                        </div>
                    </div>
                </div>
            </footer>


        </>
    )
}

export default Footer
