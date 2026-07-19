import React from 'react';

export default function AuthFooter({ prompt, actionLabel, onAction }) {
  return (
    <div className="mt-6 text-center text-sm text-slate-600">
      {prompt}{' '}
      <button
        type="button"
        onClick={onAction}
        className="font-semibold text-blue-600 transition hover:text-blue-700"
      >
        {actionLabel}
      </button>
    </div>
  );
}
