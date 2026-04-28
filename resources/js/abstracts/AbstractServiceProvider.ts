import { Component } from 'vue';

export default abstract class AbstractServiceProvider
{
    /**
     * Returns the addon icon (small image) used for visual identification 
     * in the user interface.
     * @returns string
     */
    abstract getIco():string;
    
    /**
     * Returns a larger collage image representing the addon, typically 
     * used in previews or detailed views.
     * @returns string
     */
    abstract getCollage():string;

    /**
     * Returns a Vue.js component representing the configuration form with 
     * available addon options.
     * @returns Component
     */
    abstract getOptionsForm():Component;

    /**
     * Returns configuration for workflow graph blocks, including structure, 
     * behavior, and interaction rules.
     * @returns string[]
     */
    abstract getWorkflowBlocks():string[];
}