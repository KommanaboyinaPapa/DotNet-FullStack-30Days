import { Component, signal } from '@angular/core';
import { PipesDemo } from './pipes-demo/pipes-demo';
import { CustomPipesDemo } from './custom-pipes-demo/custom-pipes-demo';
import { PipeChainingDemo } from './pipe-chaining-demo/pipe-chaining-demo';
import { ServicesDemo } from './services-demo/services-demo';
import { DependencyInjectionDemo } from './dependency-injection-demo/dependency-injection-demo';
import { InjectFunctionDemo } from './inject-function-demo/inject-function-demo';
import { InjectableDemo } from './injectable-demo/injectable-demo';
import { RendererDemo } from './renderer-demo/renderer-demo';

@Component({
  imports: [
    PipesDemo,
    CustomPipesDemo,
    PipeChainingDemo,
    ServicesDemo,
    DependencyInjectionDemo,
    InjectFunctionDemo,
    InjectableDemo,
    RendererDemo,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular Learning Playground');
}
