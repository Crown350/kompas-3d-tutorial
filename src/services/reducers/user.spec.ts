import userReducer from './user';
import { resetProgress, updateModules } from 'services/actions/user';

describe('userReducer', () => {
  it('adds completed lesson and ignores duplicate entries', () => {
    const initial = { progress: {}, theme: 'light' };
    const afterFirst = userReducer(initial, updateModules('mod-1', 'lesson-1'));
    const afterDuplicate = userReducer(
      afterFirst,
      updateModules('mod-1', 'lesson-1'),
    );

    expect(afterFirst.progress['mod-1']).toEqual(['lesson-1']);
    expect(afterDuplicate.progress['mod-1']).toEqual(['lesson-1']);
  });

  it('clears all progress on resetProgress', () => {
    const initial = { progress: { 'mod-1': ['lesson-1'] }, theme: 'dark' };
    const afterReset = userReducer(initial, resetProgress());

    expect(afterReset.progress).toEqual({});
    expect(afterReset.theme).toBe('dark');
  });
});
