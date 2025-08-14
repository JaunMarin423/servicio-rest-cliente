import { Request, Response } from 'express';

type MockResponse = Response & {
  status: jest.Mock<MockResponse>;
  json: jest.Mock<Response>;
  statusCode?: number;
};

export const createMockRequest = (query: Record<string, any> = {}): Partial<Request> => ({
  query,
  body: {},
  params: {},
  headers: {},
});

export const createMockResponse = (): MockResponse => {
  const res: Partial<MockResponse> = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as MockResponse;
};

export const mockNext = jest.fn();
