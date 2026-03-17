import {demoMemos} from '../data/demoMemos';

export const nextStatus = status => {
  switch (status) {
    case 'draft':
      return 'working';
    case 'working':
      return 'ready';
    case 'ready':
      return 'archived';
    default:
      return 'draft';
  }
};

export const createMemo = draft => ({
  id: `${draft.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
  title: draft.title.trim(),
  owner: draft.owner.trim(),
  lane: draft.lane.trim(),
  summary: draft.summary.trim(),
  status: draft.status,
  updatedAt: 'Updated just now',
});

export const filterMemos = ({memos, query, statusFilter}) => {
  const normalizedQuery = query.trim().toLowerCase();

  return memos.filter(memo => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${memo.title} ${memo.owner} ${memo.lane} ${memo.summary}`
        .toLowerCase()
        .includes(normalizedQuery);
    const matchesStatus =
      statusFilter === 'all' || memo.status === statusFilter;

    return matchesQuery && matchesStatus;
  });
};

export const initialMemos = () => demoMemos;
