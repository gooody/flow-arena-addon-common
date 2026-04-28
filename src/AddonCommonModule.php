<?php

namespace FlowArenaModule\AddonCommon;

use App\Common\AddOns\Contracts\ModuleInterface;
use FlowArenaModule\AddonCommon\Abstracts\AbstractModule;


class AddonCommonModule extends AbstractModule implements ModuleInterface
{
    /**
     * Flag indicating whether this class is treated as an addon module within the system.
     * @type bool
     */
    protected bool $isAddon = false;
     
    /**
     * User-facing addon name displayed in UI and external interfaces.
     * @type string
     */
    protected string $title = 'Addon Common';

    /**
     * Unique internal addon alias, used system-wide; must not contain spaces.
     * @type string
     */
    protected string $alias = 'AddonCommon';

    /**
     * Returns a list of abstract frontend definitions used to build or extend UI logic.
     */
    public function getFrontAbstracts():array|null
    {
        return [
            'AbstractServiceProvider' => $this->relativePath(__DIR__,  "../resources/js/abstracts/AbstractServiceProvider.ts"),
            'AbstractFlowElements' => $this->relativePath(__DIR__,  "../resources/js/abstracts/AbstractFlowElements.ts"),
        ];
    }

    /**
     * Returns additional frontend configuration or auxiliary metadata not covered by main definitions.
     */
    public function getFrontMiscellaneous():array|null
    {
        return [
            'ExpansionPointBlock' => $this->relativePath(__DIR__,  "../resources/js/components/ExpansionPoint.ts"),
        ];
    }

}
