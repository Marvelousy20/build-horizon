import { deliverContact } from "../contact/deliver";
import type { BillingGateway, ContactGateway, DecisionRepository, DocumentRepository, ForecastRepository, ReconciliationRepository } from "../domain/repositories";

const unavailable = "That action has no result to show.";

export const documentRepository: DocumentRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "No document records are available for this project.",
    };
  },
};

export const reconciliationRepository: ReconciliationRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "No reconciled lines are available for this project.",
    };
  },
};

export const forecastRepository: ForecastRepository = {
  async current() {
    return {
      status: "unavailable",
      reason: "No saved forecast is available. Use the worksheet with figures you enter.",
    };
  },
  async compare() {
    return {
      status: "unavailable",
      reason: "A comparison needs two saved forecast versions.",
    };
  },
};

export const decisionRepository: DecisionRepository = {
  async list() {
    return {
      status: "unavailable",
      reason: "No approval record is available for this project.",
    };
  },
};

export const contactGateway: ContactGateway = {
  submit(message) {
    return deliverContact(message);
  },
};

export const billingGateway: BillingGateway = {
  describe() {
    return { checkout: "unavailable", reason: unavailable };
  },
};
