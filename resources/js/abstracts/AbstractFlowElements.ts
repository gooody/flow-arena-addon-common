import { CoordinatesType, FlowArenaMicroservicesInterface } from '../types';


export default abstract class AbstractFlowElements
{
    /**
     * Unique node shape identifier used by @antv/x6 to define 
     * visual representation and behavior.
     */
    static nodeShape:string

    /**
     * Prevents duplicate registration of the component within @antv/x6 
     * by tracking its registration state.
     */
    static isRegistered:boolean = false;

    /**
     * Defines the default number of expansion points available 
     * when the node is initialized.
     */
    abstract readonly defaultNumberOfExpansionPoint:number;

    /**
     * Specifies the maximum allowed number of expansion points 
     * that can be added to the node.
     */
    abstract readonly maximumNumberOfExpansionPoint:number;
    
    /**
     * Specifies the minimum required number of expansion points 
     * that must exist on the node.
     */
    abstract readonly minimumNumberOfExpansionPoint:number;

    
    /**
     * List of required keys that cannot be removed to preserve 
     * essential node configuration.
     */
    protected keyDeletionForbidden = [];
    
    /**
     * Unique node shape identifier used by @antv/x6 to define 
     * visual representation and behavior.
     */
    protected nodeShape:string;
    
    constructor()
    {
        const self = this.constructor as typeof AbstractFlowElements & { nodeShape: string };
        this.nodeShape = self.nodeShape;
    }

    /**
     * Returns the node schema describing its structure, appearance, 
     * and interaction rules in @antv/x6.
     * @returns object
     */
    protected abstract getNodeDefinition() :object;

    /**
     * Returns additional properties to extend the base node object configuration in @antv/x6.
     * @returns object
     */
    protected nodeAdditionalFields():object {
        return {};
    }

    /**
     * Returns the default number of expansion points assigned to the node.
     * @returns number
     */
    getDefaultNumberOfExpansionPoint() :number {
        return this.defaultNumberOfExpansionPoint;
    }

    /**
     * Returns the list of protected keys that cannot be removed from the node configuration.
     * @returns string[]
     */
    getKeyDeletionForbidden() :string[] {
        return this.keyDeletionForbidden;
    }

    /**
     * Generates a unique key for node elements, optionally based on a base key and unique suffix.
     * @param string|null key
     * @param string|number unic
     * @returns string
     */
    getKey(key:string|null = null, unic:string|number='') :string {
        return key || `EP-${ Date.now() }${unic}`
    }

    /**
     * Returns horizontal offset value used when positioning newly created elements in the workflow.
     * @returns number
     */
    shiftAlongX() :number {
        return 75;
    }
    
    /**
     * Returns vertical offset value used when positioning newly created elements in the workflow.
     * @returns number
     */
    shiftAlongY() :number {
        return 75;
    }

    /**
     * Calculates coordinates for a new expansion point element based on the addon position and 
     * existing expansion point nodes.
     * @param CoordinatesType addOnCoordinates 
     * @param CoordinatesType[] expansionPointBlocksCoordinates 
     * @returns CoordinatesType
     */
    calculateCoordinatesOfExpansionPoint(addOnCoordinates :CoordinatesType, expansionPointBlocksCoordinates :CoordinatesType[]):CoordinatesType {
        let x:number = 0;
        let y:number = 0;

        if (expansionPointBlocksCoordinates.length) {
            x = (expansionPointBlocksCoordinates.sort((objA, objB) => objB.x - objA.x))[0]?.x || 0;
            y = (expansionPointBlocksCoordinates.sort((objA, objB) => objB.y - objA.y))[0]?.y || 0;
            x += this.shiftAlongX();
        } else {
            x = addOnCoordinates.x + this.shiftAlongX()
            y = addOnCoordinates.y + this.shiftAlongY()
        }
        
        return {x, y}
    }

}