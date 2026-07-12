import { Parser } from 'json2csv';

export const exportToCsv = (data: Record<string, unknown>[], fields: string[]): string => {
  try {
    const parser = new Parser({ fields });
    return parser.parse(data);
  } catch (err) {
    throw new Error('Failed to generate CSV');
  }
};
