import api from './api';

export const questionKinds = ['choice', 'multiple_select', 'true_false', 'numeric', 'short_answer', 'writing', 'matching', 'categorize'];

export function newQuestion(kind = 'choice') {
  let options = [];
  let answer = '';

  switch (kind) {
    case 'choice':
    case 'multiple_select':
      options = ['', '', '', ''];
      answer = kind === 'multiple_select' ? [0] : 0;
      break;
    case 'true_false':
      options = ['True', 'False'];
      answer = 0;
      break;
    case 'matching':
    case 'categorize':
      options = ['Group 1', 'Group 2'];
      answer = {};
      break;
    case 'writing':
      answer = null;
      break;
  }

  return {
    id: crypto.randomUUID(),
    kind,
    text: '',
    options,
    items: [],
    answer,
    explanation: '',
    hint: '',
    standard: '',
    points: 1,
    distractors: {},
  };
}

export async function downloadFile(url, name) {
  const { data } = await api.get(url, { responseType: 'blob' });
  const object = URL.createObjectURL(data); const a = document.createElement('a'); a.href = object; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(object), 1000);
}
