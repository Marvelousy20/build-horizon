import type { BillingGateway, ContactGateway, DecisionRepository, DocumentRepository, ForecastRepository, ReconciliationRepository } from "../domain/repositories";

const unavailable = "This preview has no connected service for that action.";

export const documentRepository: DocumentRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "Document storage and extraction are not connected. Files selected in this preview stay in the browser tab and are not turned into records.",
    };
  },
};

export const reconciliationRepository: ReconciliationRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "Reconciliation is not connected. No lines have been matched, and none will be invented.",
    };
  },
};

export const forecastRepository: ForecastRepository = {
  async current() {
    return {
      status: "unavailable",
      reason: "The forecast service is not connected. Figures below stay unavailable unless you calculate them from assumptions you enter.",
    };
  },
  async compare() {
    return {
      status: "unavailable",
      reason: "Forecast comparison needs two versions from the forecast service. None exist in this preview.",
    };
  },
};

export const decisionRepository: DecisionRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "Decision approval is not connected. No reviewers or decisions are recorded on a server.",
    };
  },
};

export const contactGateway: ContactGateway = {
  async submit() {
    return {
      status: "unavailable",
      reason: "Online submission is unavailable. This message was not sent and was not stored.",
    };
  },
};

export const billingGateway: BillingGateway = {
  describe() {
    return { checkout: "unavailable", reason: unavailable };
  },
};
