import {baseFetch} from '@/shared/api/base/base-fetch';
import {IFaq} from '@/shared/types/interfaces/faq.interface';

class FaqService {
    public async getFrequentlyAskedQuestions() {
        return await baseFetch<IFaq[]>('frequently-asked-questions?page=0&size=30');
    }
}

export const faqService = new FaqService();
