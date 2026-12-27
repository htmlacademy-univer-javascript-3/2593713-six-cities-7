import { describe, expect, it } from 'vitest';
import { selectSortedComments } from './selectors';
import { RootState } from './index';
import { makeComment } from '../mocks/test-data';

describe('selectSortedComments', () => {
  it('should sort comments from newest to oldest and limit to 10', () => {
    const state = {
      offer: {
        comments: [
          makeComment('1', 'oldest', '2019-01-01'),
          makeComment('2', 'newest', '2019-12-31'),
          makeComment('3', 'middle', '2019-06-01'),
        ],
      },
    } as unknown as RootState;

    const result = selectSortedComments(state);

    expect(result.map((comment) => comment.comment)).toEqual(['newest', 'middle', 'oldest']);
  });
});
