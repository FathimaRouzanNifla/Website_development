import React from 'react';
import {
  Page01Cover,
  Page02Intro,
  Page03OneTimeOverview,
} from './CoverAndIntroPages';
import {
  Page04StarterWebsite,
  Page05ProfessionalWebsite,
  Page06EcommerceWebsite,
  Page07CustomWebApp,
} from './DevelopmentPosterPages';
import {
  Page08SubscriptionIntro,
  Page09StarterSubscription,
  Page10BusinessSubscription,
  Page11OnlineStoreSubscription,
  Page12SubscriptionComparison,
} from './SubscriptionPages';
import {
  Page13AdditionalDevServices,
  Page14SubscriptionAddons,
  Page15Exclusions,
  Page16Process,
} from './ServicesAndScopePages';
import {
  Page14RedesignOverview,
  Page15RedesignProcess,
} from './RedesignPages';
import {
  Page17PaymentTerms,
  Page18SubscriptionTerms,
  Page19BillingTerms,
  Page20Faqs,
  Page21FindSolution,
  Page22BackCover,
} from './TermsAndGuidancePages';

interface CataloguePageProps {
  pageNumber: number;
  onNavigate?: (pageNumber: number) => void;
  interactive?: boolean;
}

export const CataloguePageRenderer: React.FC<CataloguePageProps> = ({
  pageNumber,
  onNavigate,
  interactive = true,
}) => {
  switch (pageNumber) {
    case 1:
      return <Page01Cover />;
    case 2:
      return <Page02Intro onNavigate={interactive ? onNavigate : undefined} interactive={interactive} />;
    case 3:
      return <Page03OneTimeOverview onNavigate={interactive ? onNavigate : undefined} interactive={interactive} />;
    case 4:
      return <Page04StarterWebsite />;
    case 5:
      return <Page05ProfessionalWebsite />;
    case 6:
      return <Page06EcommerceWebsite />;
    case 7:
      return <Page07CustomWebApp />;
    case 8:
      return <Page08SubscriptionIntro />;
    case 9:
      return <Page09StarterSubscription />;
    case 10:
      return <Page10BusinessSubscription />;
    case 11:
      return <Page11OnlineStoreSubscription />;
    case 12:
      return <Page12SubscriptionComparison />;
    case 13:
      return <Page13AdditionalDevServices />;
    case 14:
      return <Page14RedesignOverview />;
    case 15:
      return <Page15RedesignProcess onNavigate={interactive ? onNavigate : undefined} interactive={interactive} />;
    case 16:
      return <Page14SubscriptionAddons />;
    case 17:
      return <Page15Exclusions />;
    case 18:
      return <Page16Process />;
    case 19:
      return <Page17PaymentTerms />;
    case 20:
      return <Page18SubscriptionTerms />;
    case 21:
      return <Page19BillingTerms />;
    case 22:
      return <Page20Faqs />;
    case 23:
      return <Page21FindSolution onNavigate={interactive ? onNavigate : undefined} interactive={interactive} />;
    case 24:
      return <Page22BackCover />;
    default:
      return <Page01Cover />;
  }
};
