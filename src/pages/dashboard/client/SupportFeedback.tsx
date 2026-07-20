import React from 'react';

export const SupportFeedback: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">💬 الدعم والملاحظات</h2>
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-xl">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">ما هو موضوع استفسارك؟</label>
            <input type="text" className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500" placeholder="مثال: تعديل على الألوان" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">الوصف بالتفصيل</label>
            <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl p-3 text-sm focus:outline-none focus:border-indigo-500" placeholder="يرجى كتابة ملاحظتك هنا بالتفصيل..."></textarea>
          </div>
          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 transition font-bold text-sm text-white rounded-xl">إرسال بطاقة الدعم</button>
        </form>
      </div>
    </div>
  );
};