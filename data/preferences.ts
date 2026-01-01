import { Question } from '@/types';

/**
 * 希望プロファイル質問（P1〜P5）
 * 診断の最後に追加する価値観の質問
 */
export const preferenceQuestions: Question[] = [
  {
    id: 'P1',
    text: '収入を優先したい（できれば年収を上げたい）',
    type: 'scale'
  },
  {
    id: 'P2',
    text: '生活の余白（WLB）を優先したい（残業少なめ・安定した生活）',
    type: 'scale'
  },
  {
    id: 'P3',
    text: '成長を優先したい（負荷があっても成長できる環境）',
    type: 'scale'
  },
  {
    id: 'P4',
    text: '社会的意義（インパクト）を優先したい（社会や人への影響）',
    type: 'scale'
  },
  {
    id: 'P5',
    text: '安定性を優先したい（雇用・収入のブレの小ささ／将来の不安が少ない）',
    type: 'scale'
  }
];

/**
 * 希望プロファイルのラベル
 */
export const preferenceLabels: Record<string, string> = {
  P1: '収入',
  P2: 'WLB',
  P3: '成長',
  P4: '社会的意義',
  P5: '安定性'
};

/**
 * 希望プロファイルの説明
 */
export const preferenceDescriptions: Record<string, string> = {
  P1: '収入を優先したい（年収を上げたい）',
  P2: '生活の余白を優先したい（残業少なめ・WLB）',
  P3: '成長を優先したい（負荷があっても成長したい）',
  P4: '社会的意義を優先したい（インパクトを出したい）',
  P5: '安定性を優先したい（雇用・収入の安定）'
};
