import {mpPlugin} from './tools/mp.mjs';import {binaPlugin} from './tools/binalar.mjs';
export default {base:'./',plugins:[mpPlugin(),binaPlugin()],build:{target:'esnext',chunkSizeWarningLimit:2000}};
