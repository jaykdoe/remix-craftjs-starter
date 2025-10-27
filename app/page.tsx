

"use client";

import { Editor, Frame, Element } from '@craftjs/core';
import { SideMenu } from '~/components/side-menu';
import { Header } from '~/components/header';
import { Canvas } from '~/components/canvas';
import { NodeButton } from '~/components/node/button';
import {
  NodeCardHeader,
  NodeCard,
  NodeCardContent,
  NodeCardDescription,
  NodeCardTitle,
  NodeCardFooter,
} from '~/components/node/card';
import { ReactIframe } from '~/components/react-iframe';
import { ControlPanel } from '~/components/control-panel';
import { Viewport } from '~/components/viewport';
import { RenderNode } from '~/components/render-node';
import { componentsMap } from '~/components/node/components-map';
import { NodeOneBlock, NodeTwoBlocks } from '~/components/node/layout';
import { ResizeHandle } from '~/components/resize-handle';
import { useState } from 'react';

export default function Home() {
  const [sidebarWidth, setSidebarWidth] = useState(256); // 16rem = 256px
  const [controlPanelWidth, setControlPanelWidth] = useState(320); // 20rem = 320px

  const handleSidebarResize = (delta: number) => {
    setSidebarWidth(prev => {
      const newWidth = prev + delta;
      return Math.max(200, Math.min(400, newWidth));
    });
  };

  const handleControlPanelResize = (delta: number) => {
    setControlPanelWidth(prev => {
      const newWidth = prev - delta;
      return Math.max(250, Math.min(500, newWidth));
    });
  };

  return (
    <section className="w-full min-h-screen flex flex-col bg-background">
      <Header />
      <Editor
        resolver={{
          NodeButton,
          Canvas,
          NodeCardHeader,
          NodeCard,
          NodeCardContent,
          NodeCardDescription,
          NodeCardTitle,
          NodeCardFooter,
          NodeOneBlock,
          NodeTwoBlocks,
        }}
        onRender={RenderNode}
      >
        <div className="flex flex-1 relative overflow-hidden">
          <div
            className="bg-background border-r border-border overflow-y-auto transition-all duration-200"
            style={{ width: `${sidebarWidth}px`, minWidth: '200px', maxWidth: '400px' }}
          >
            <SideMenu componentsMap={componentsMap} />
          </div>

          <ResizeHandle
            onResize={handleSidebarResize}
            min={200}
            max={400}
          />

          <div className="flex-1 flex flex-col min-w-0">
            <Viewport>
              <div className="p-4 w-full h-full bg-card border-2 border-dashed border-border rounded-lg">
                <Frame>
                  <Element is={Canvas} id="ROOT" canvas>
                    <NodeButton>Button 1</NodeButton>
                    <NodeButton>Button 2</NodeButton>
                    <NodeButton>Button 3</NodeButton>
                    <NodeButton>Button 4</NodeButton>
                  </Element>
                </Frame>
              </div>
            </Viewport>
          </div>

          <ResizeHandle
            onResize={handleControlPanelResize}
            min={250}
            max={500}
          />

          <div
            className="bg-background border-l border-border overflow-y-auto transition-all duration-200"
            style={{ width: `${controlPanelWidth}px`, minWidth: '250px', maxWidth: '500px' }}
          >
            <ControlPanel />
          </div>
        </div>
      </Editor>
    </section>
  );
}
