<?php

namespace FlowArenaModule\AddonCommon\Abstracts;

use Modules\WorkflowEngine\Services\BootAddonService;


abstract class AbstractModule
{
    /**
     * User-facing addon name displayed in UI and external interfaces.
     * @type string
     */
    protected string $title = '';
    /**
     * Unique internal addon alias, used system-wide; must not contain spaces.
     * @type string
     */
    protected string $alias = '';

    /**
     * Programming language in which the addon is implemented and executed.
     * @type string
     */
    protected string $language = '';
        
    /**
     * Human-readable description explaining what the addon does and its purpose.
     * @type string
     */
    protected string $description = '';
      
    /**
     * Path to the TypeScript file defining frontend integration logic.
     * @type string
     */
    protected string $frontServiceProvider = '';
    
    /**
     * Flag indicating whether this class is treated as an addon module within the system.
     * @type bool
     */
    protected bool $isAddon = true;

    /**
     * Getter for $isAddon flag, indicates whether this class is registered as an addon.
     * @return bool
     */
    public function isAddon(): bool 
    {
        return $this->isAddon;
    }

    /**
     *  Returns the internal unique alias used to identify the addon in the system.
     * @return string
     */
    public function getAlias(): string 
    {
        return $this->alias;
    }

    /**
     * Returns the user-facing title of the addon for display purposes.
     * @return string
     */
    public function getTitle():string 
    {
        return $this->title;
    }
    
    /**
     * Returns a human-readable description explaining the addon’s purpose and behavior.
     * @return string
     */
    public function getDescription():string 
    {
        return $this->description;
    }
    
    /**
     * Returns the programming language in which the addon is implemented.
     * @return string
     */
    public function getLanguage():string 
    {
        return $this->language;
    }
        
    /**
     * Returns the addon type/category defining where and how it is used in the system.
     * @return string
     */
    public function getBlockType():string 
    {
        return $this->blockType;
    }    
    
    /**
     * Returns the handler class responsible for executing the addon’s core logic.
     * @return string
     */
    public function getHandler() :string
    {
        return $this->handler;
    }
    
    /**
     * Returns the frontend service provider file path used for UI integration, or null if not defined.
     * @return string|null
     */
    public function getFrontServiceProvider():string|null
    {
        return null;
    }

    /**
     * Returns a list of abstract frontend definitions used to build or extend UI logic.
     * @return array|null
     */
    public function getFrontAbstracts():array|null
    {
        return null;
    }
    
    /**
     * Returns frontend data type definitions used to configure or validate UI integration.
     * @return array|null
     */
    public function getFrontTypes():array|null
    {
        return null;
    }

    /**
     * Returns additional frontend configuration or auxiliary metadata not covered by main definitions.
     * @return array|null
     */    
    public function getFrontMiscellaneous():array|null
    {
        return null;
    }
    
    /**
     * Builds an absolute file path based on a given directory and relative file path.
     * @return string
     */
    protected function relativePath($dir, $filePath):string 
    {
        $realPath = realpath($dir . DIRECTORY_SEPARATOR . $filePath);
        $relativePath = str_replace(base_path(), '', $realPath);
        return $relativePath;
    }   

    /**
     * Initializes addon runtime logic, automatically registering and extending Laravel capabilities based on addon requirements and configuration.
     * @return void
     */
    public function boot( BootAddonService $bootAddonService ):void
    { }    
}
