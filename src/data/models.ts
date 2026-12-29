export type LeaderboardEntry = {
  rank: number;
  lab: string;
  model: string;
  score: number;
  error: number;
  modelRank: number;
  spread: string;
  logo: string;
  color: string;
};

/**
 * The featured row. Its leaderboard position is animated from 11 to 2.
 * Values follow the provided reference recording and are not fetched live.
 */
export const QWEN_ROW: LeaderboardEntry = {
  rank: 2,
  lab: 'Alibaba',
  model: 'qwen3.8-max',
  score: 1496,
  error: 10,
  modelRank: 5,
  spread: '1 ↔ 17',
  logo: '✣',
  color: '#0b55ff',
};

/**
 * The ten rows behind the featured row. When the featured row passes a row,
 * that row is pushed down by one position.
 */
export const LEADERBOARD: LeaderboardEntry[] = [
  {rank: 1, lab: 'Anthropic', model: 'claude-fable-5', score: 1509, error: 6, modelRank: 1, spread: '1 ↔ 4', logo: 'AI', color: '#111111'},
  {rank: 2, lab: 'Meta', model: 'muse-spark-1.1', score: 1490, error: 6, modelRank: 9, spread: '4 ↔ 18', logo: '∞', color: '#1677ff'},
  {rank: 3, lab: 'Google', model: 'gemini-3-pro', score: 1486, error: 4, modelRank: 11, spread: '5 ↔ 19', logo: 'G', color: '#2b78e4'},
  {rank: 4, lab: 'Moonshot', model: 'kimi-k3-max', score: 1485, error: 10, modelRank: 13, spread: '4 ↔ 31', logo: 'K', color: '#111111'},
  {rank: 5, lab: 'OpenAI', model: 'gpt-5.6-sol-xhigh', score: 1483, error: 6, modelRank: 15, spread: '5 ↔ 29', logo: '◎', color: '#111111'},
  {rank: 6, lab: 'SpaceXAI', model: 'grok-4.20-beta1', score: 1474, error: 5, modelRank: 25, spread: '13 ↔ 40', logo: '⌁', color: '#111111'},
  {rank: 7, lab: 'Z.ai', model: 'glm-5.2-max', score: 1469, error: 5, modelRank: 33, spread: '18 ↔ 47', logo: 'Z', color: '#151515'},
  {rank: 8, lab: 'Baidu', model: 'ernie-5.1', score: 1468, error: 5, modelRank: 38, spread: '19 ↔ 48', logo: '◇', color: '#1685f8'},
  {rank: 9, lab: 'Xiaomi', model: 'mimo-v2.5-pro', score: 1466, error: 4, modelRank: 40, spread: '21 ↔ 51', logo: 'mi', color: '#222222'},
  {rank: 10, lab: 'DeepSeek', model: 'deepseek-v4-pro', score: 1458, error: 4, modelRank: 49, spread: '39 ↔ 60', logo: '◒', color: '#4169ff'},
];

export const BOARD_META = {
  date: 'Aug 1, 2026',
  votes: '7,571,037 votes',
  labs: '27 labs',
  autoEval: '1 AutoEval',
} as const;
