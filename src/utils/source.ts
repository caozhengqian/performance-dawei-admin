import axios from 'axios';
import sourcemap from 'source-map-js';

const getSourceMap = async(url:string)=>{
    return await axios.get(url);
}
const findCodeBySourceMap = async(stackFrame:any)=>{
    try {
        // fileName 可能带查询参数（如 Vite 预构建依赖的 ?v=xxx 或 HMR 的 ?t=xxx），
        // 直接拼 `.map` 会得到 `xxx.js?v=xxx.map` 这种非法 URL，服务端会回退返回 JS 源码，
        // 导致 JSON.parse 报错。这里先去 query/hash 再拼 .map。
        const baseUrl = String(stackFrame.fileName).split('?')[0].split('#')[0];
        const sourceData:any = await getSourceMap(baseUrl + '.map');//获取map文件
        let fileContent = sourceData.data//map文件内容

        // axios 在 content-type 为 application/json 时自动解析成对象，其它情况返回字符串
        if (typeof fileContent === 'string') {
            fileContent = JSON.parse(fileContent);
        }
        // 校验确实是 sourcemap（必须有 sources），否则可能是 SPA 回退返回的 HTML/JS
        if (!fileContent || typeof fileContent !== 'object' || !Array.isArray(fileContent.sources)) {
            return null;
        }

        // source-map-js 的 SourceMapConsumer 是同步的，无需 await
        const consumer = new sourcemap.SourceMapConsumer(fileContent)
        // 通过报错位置，获取报错的整个tsx文件
        const originalPosition = consumer.originalPositionFor({
            line:stackFrame.lineNumber,
            column:stackFrame.columnNumber
        })
        const code = consumer.sourceContentFor(originalPosition.source)
        // console.log('还原后的tsx文件',code);
        return {
            code: (code ?? '') as string,
            line: originalPosition.line as number,
            source: (originalPosition.source ?? '') as string,
            fileName: stackFrame.fileName as string,
        };
    } catch (e) {
        // map 不存在 / 跨域 / 非 JSON 时静默降级，避免未处理的 Promise 异常
        return null;
    }
}
export {findCodeBySourceMap}