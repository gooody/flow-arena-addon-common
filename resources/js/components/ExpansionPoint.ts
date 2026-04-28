
import { AbstractFlowElements } from 'virtual:AddOnAbstract';
import { WorkflowTypes } from 'virtual:AddOnMiscellaneous';

export default class ExpansionPoint extends AbstractFlowElements implements WorkflowTypes.FlowArenaMicroservicesInterface 
{
    /**
     * Unique node shape identifier used by @antv/x6 to define 
     * visual representation and behavior.
     */
    static readonly nodeShape = 'plus-add';

    /**
     * Returns the node schema describing its structure, appearance, 
     * and interaction rules in @antv/x6.
     * @returns object
     */
    protected getNodeDefinition()
    {
        return {
            width: 20,
            height: 20,
            markup: [
                { tagName: 'circle', selector: 'body' },
                { tagName: 'path', selector: 'cross' },
            ],
            attrs: {
                body: {
                    refCx: '50%',
                    refCy: '50%',
                    refR: '50%',
                    fill: '#1890ff',
                    stroke: '#096dd9',
                    strokeWidth: 5,
                },
                cross: {
                    d: 'M5 10 L15 10 M10 5 L10 15',
                    stroke: '#FFFFFF70',
                    strokeWidth: 3,
                },
            }
        };
    }
}
