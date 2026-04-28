
import { Graph, Node} from '@antv/x6';

export type CoordinatesType = { x:number, y: number };

export interface FlowArenaMicroservicesInterface
{
    getGraphNode():Node
    remove():void
    getNodeDefinition() :object;
    nodeAdditionalFields():object;
    getDefaultNumberOfExpansionPoint() :number;
    getKeyDeletionForbidden() :string[];
    getKey(key:string|null, unic:string|number):string;
    shiftAlongX() :number;
    shiftAlongY() :number;
    calculateCoordinatesOfExpansionPoint(addOnCoordinates :CoordinatesType, expansionPointBlocksCoordinates :CoordinatesType[]) :CoordinatesType;
}

export default { }



