import axios from 'axios';
import sourcemap from 'source-map-js';

const getSourceMap = async(url:string)=>{
    return await axios.get(url);
}
const findCodeBySourceMap = async(stackFrame:any)=>{
    console.log('sourcemap文件路径'+stackFrame.fileName + '.map');
    
    const sourceData:any = await getSourceMap(stackFrame.fileName + '.map');//获取map文件
    const fileContent = sourceData.data//map文件内容
    console.log(fileContent);
    
    const consumer = await new sourcemap.SourceMapConsumer(fileContent)
    // 通过报错位置，获取报错的整个tsx文件
    const originalPosition = consumer.originalPositionFor({
        line:stackFrame.lineNumber,
        column:stackFrame.columnNumber
    })
    const code = consumer.sourceContentFor(originalPosition.source)
    console.log('还原后的tsx文件',code);
    return code+"";
}
export {findCodeBySourceMap}