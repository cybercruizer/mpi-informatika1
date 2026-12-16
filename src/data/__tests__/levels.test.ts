import { describe, expect, it } from 'vitest';
import {
  CHOOSE_LEVELS,
  COMPARE_LEVELS,
  GROUP_LEVELS,
  IDENTIFY_LEVELS,
  SEQUENCE_LEVELS,
  SORT_LEVELS,
} from '../levels';
import { GAME_OBJECTS } from '../objects';
import { APP_IDENTITY, MODULES_META } from '../modulesMeta';

describe('Identitas & Metadata Media Pembelajaran', () => {
  it('memiliki identitas mapel, fase, dan pengembang yang sesuai', () => {
    expect(APP_IDENTITY.subject).toBe('Informatika');
    expect(APP_IDENTITY.grade).toBe('Kelas 1 SD');
    expect(APP_IDENTITY.phase).toBe('Fase A');
    expect(APP_IDENTITY.element).toBe('Berpikir Komputasional');
    expect(APP_IDENTITY.developerFull).toBe('Septiana Listyarini, PPG Informatika UNY 2026');
  });

  it('memiliki 6 modul sesuai Capaian Pembelajaran Fase A', () => {
    expect(MODULES_META).toHaveLength(6);
  });
});

describe('Validasi 3 Level per Modul & Referensi Objek SVG', () => {
  it('IdentifyModule memiliki 3 level dengan target yang valid', () => {
    expect(IDENTIFY_LEVELS).toHaveLength(3);
    for (const lvl of IDENTIFY_LEVELS) {
      expect(lvl.targetIds.length).toBeGreaterThan(0);
      for (const id of lvl.items) {
        expect(GAME_OBJECTS[id]).toBeDefined();
      }
      for (const tid of lvl.targetIds) {
        expect(lvl.items).toContain(tid);
      }
    }
  });

  it('CompareModule memiliki 3 level dengan objek kiri & kanan valid', () => {
    expect(COMPARE_LEVELS).toHaveLength(3);
    for (const lvl of COMPARE_LEVELS) {
      expect(GAME_OBJECTS[lvl.left.objectId]).toBeDefined();
      expect(GAME_OBJECTS[lvl.right.objectId]).toBeDefined();
      expect(['left', 'right']).toContain(lvl.correctSide);
    }
  });

  it('ChooseModule memiliki 3 level dengan opsi & jawaban valid', () => {
    expect(CHOOSE_LEVELS).toHaveLength(3);
    for (const lvl of CHOOSE_LEVELS) {
      for (const id of lvl.options) {
        expect(GAME_OBJECTS[id]).toBeDefined();
      }
      for (const cid of lvl.correctIds) {
        expect(lvl.options).toContain(cid);
      }
    }
  });

  it('SortModule memiliki 3 level dengan 2 wadah dan item valid', () => {
    expect(SORT_LEVELS).toHaveLength(3);
    for (const lvl of SORT_LEVELS) {
      expect(lvl.buckets).toHaveLength(2);
      const bucketIds = lvl.buckets.map((b) => b.id);
      for (const item of lvl.items) {
        expect(GAME_OBJECTS[item.objectId]).toBeDefined();
        expect(bucketIds).toContain(item.bucketId);
      }
    }
  });

  it('GroupModule memiliki 3 level dengan 3 kelompok dan item valid', () => {
    expect(GROUP_LEVELS).toHaveLength(3);
    for (const lvl of GROUP_LEVELS) {
      expect(lvl.groups).toHaveLength(3);
      const groupIds = lvl.groups.map((g) => g.id);
      for (const item of lvl.items) {
        expect(GAME_OBJECTS[item.objectId]).toBeDefined();
        expect(groupIds).toContain(item.groupId);
      }
    }
  });

  it('SequenceModule memiliki 3 level dengan slot dan pool yang cocok', () => {
    expect(SEQUENCE_LEVELS).toHaveLength(3);
    for (const lvl of SEQUENCE_LEVELS) {
      for (const slot of lvl.slots) {
        expect(GAME_OBJECTS[slot.expectedObjectId]).toBeDefined();
      }
      for (const poolItem of lvl.pool) {
        expect(GAME_OBJECTS[poolItem.objectId]).toBeDefined();
      }
    }
  });
});
