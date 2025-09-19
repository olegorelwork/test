export type DeferredTask = {
  _retry: number;
  provider: string;
  method: string;
  args: any[];
};
