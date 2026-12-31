import {createRequire} from "module";
import path from "path";
import pug from "pug";
import {buildPugLocalsBuilder} from "./buildPugLocals.js";

const moduleRequire = typeof require === "function"
    ? require
    : createRequire(path.join(process.cwd(), "noop.js"));

// NOTE-RT: resolved through the `@randy.tarampi/views` dependency rather than a relative path, so it
// holds no matter which directory a build runs from. The old `../views/templates/index.pug` only
// worked from a `packages/*` working directory, and `letter`/`resume` moved to the repo root.
const defaultTemplatePath = () => moduleRequire.resolve("@randy.tarampi/views/templates/index.pug");

/**
 * NOTE-RT: two-stage factory — the first call captures configuration, the second renders.
 * Mirror this call shape (see `packages/job-application/gulpfile.js` `renderPrintable`):
 *
 *   const htmlRenderer = renderHtml({printableComponent, printableStylesPath});
 *   const printableRenderer = renderPrintableHtml(htmlRenderer, printableRenderOptions);
 *   const html = await printableRenderer(printable);
 *
 * Calling the returned factory with the full options object (or treating `renderHtml` itself
 * as the renderer) silently drops `printableTemplatePath`, so the default template is used.
 * Precedence for the template path: `PRINTABLE_TEMPLATE_PATH` env →
 * `__PRINTABLE_TEMPLATE_PATH__` build global → `printableTemplatePath` arg →
 * `@randy.tarampi/views/templates/index.pug` (resolved as a module).
 */
export const renderHtml = ({printableComponent, printableStylesPath, printableTemplatePath, printable}) => {
    const printablePugLocalsBuilder = buildPugLocalsBuilder({printableComponent, printableStylesPath, printable});

    return renderLocals => {
        const pugLocals = printablePugLocalsBuilder(renderLocals);
        return pug.renderFile(process.env.PRINTABLE_TEMPLATE_PATH || (typeof __PRINTABLE_TEMPLATE_PATH__ !== "undefined" && __PRINTABLE_TEMPLATE_PATH__ ? path.resolve(__PRINTABLE_TEMPLATE_PATH__) : null) || printableTemplatePath || defaultTemplatePath(), pugLocals);
    };
};

export default renderHtml;