import {baseFetch} from '@/lib/base-fetch';
import {IFaq} from '@/types/faq';

class FaqService {
    public async getFrequentlyAskedQuestions() {
        return await baseFetch<IFaq[]>('frequently-asked-questions?page=0&size=30');
    }
}

export const faqService = new FaqService();
