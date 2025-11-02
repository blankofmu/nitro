```typescript
// @ts-nocheck
import axios from 'axios';
export default defineEventHandler(async (event) => {
    const query = event.query;
    if (query && typeof query.q === 'string' && 
        /天气/.test(query.q)) {
        const apiUrl = 'https://data.cma.cn/data/cdcdataservice.html'; 
        try {
            const response = await axios.get(apiUrl);
            return response.data;
        } catch (error) {
            return { error: '获取数据失败' };
        }
    }
    return { message: '未匹配到天气相关查询' };
});
```
