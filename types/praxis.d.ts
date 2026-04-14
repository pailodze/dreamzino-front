interface PraxisGateConfig {
  sessionToken: string;
  containers: {
    card_number: string;
    card_holder: string;
    exp: string;
    cvv: string;
  };
  onValid?: () => void;
  onInvalid?: () => void;
  onLoad?: () => void;
  css?: Record<string, string>;
  labels?: Record<string, string>;
}

interface PraxisGateInstance {
  tokenizeCard(): Promise<string>;
  getCustomerCards(params: {
    merchant_id: string;
    cid: string;
  }): Promise<Array<{ token: string; card_type: string; card_number: string; card_exp: string }>>;
  pickCustomerCard(token: string): void;
  destroy?(): void;
}

interface PraxisGateConstructor {
  new (config: PraxisGateConfig): PraxisGateInstance;
}

interface Window {
  PraxisGate: PraxisGateConstructor;
}
