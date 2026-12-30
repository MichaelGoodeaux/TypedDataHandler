const {
    formatNumber,
    formatDate,
    serializeData,
    deserializeData,
  } = require('../src/formatters');
  
  it('should format a number with the default decimal places', () => {
    expect(formatNumber(42.12345).toString()).toBe('42.12');
    });

  describe('formatDate', () => {
    it('should format a date to the default format', () => {
      const date = new Date('2023-07-24');
      expect(formatDate(date)).toBe('2023-07-24');
    });
  
    it('should format a date to a custom format', () => {
      const date = new Date('2023-07-24');
      expect(formatDate(date, 'MM/dd/yyyy')).toBe('07/24/2023');
    });
  
    it('should use the UTC day by default', () => {
      expect(formatDate(new Date('2023-12-31T23:59:59Z'))).toBe('2023-12-31');
      expect(formatDate(new Date('2024-01-01T00:00:00Z'))).toBe('2024-01-01');
    });
  
    it('should use the local day when asked to', () => {
      expect(formatDate(new Date(2023, 6, 24, 0, 0), 'yyyy-MM-dd', 'local')).toBe('2023-07-24');
      expect(formatDate(new Date(2023, 6, 24, 23, 59), 'yyyy-MM-dd', 'local')).toBe('2023-07-24');
    });
  });
  
  describe('serializeData', () => {
    it('should serialize an object to a JSON string', () => {
      const data = { key: 'value', number: 42, nested: { prop: 'nested value' } };
      const jsonString = '{"key":"value","number":42,"nested":{"prop":"nested value"}}';
      expect(serializeData(data)).toBe(jsonString);
    });
  });
  
  describe('deserializeData', () => {
    it('should deserialize a JSON string to an object', () => {
      const jsonString = '{"key":"value","number":42,"nested":{"prop":"nested value"}}';
      const data = { key: 'value', number: 42, nested: { prop: 'nested value' } };
      expect(deserializeData(jsonString)).toEqual(data);
    });
  });
  