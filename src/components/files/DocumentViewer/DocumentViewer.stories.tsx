import React, { useState } from 'react';
import { View } from 'react-native';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/buttons/Button/Button';
import { DocumentViewer, type DocumentViewerItem } from './DocumentViewer';
import type { DocumentText } from './documentLogic';

const PAGE = `<!doctype html><html><head><style>
body{font:16px system-ui;margin:24px;color:#14210a;background:#f4f8ec}
button{font:inherit;padding:10px 18px;border-radius:999px;border:0;background:#5b8c1e;color:#fff}
output{display:block;font-size:44px;font-weight:700;margin:16px 0}
</style></head><body>
<h1>Sync speeds</h1><p>A page somebody shared. It runs here, shut in its frame: press the button.</p>
<p><a id="jump" href="#end">Jump to the end</a> · <a id="out" href="https://example.com/">A link out</a> · <button id="leave">Try to leave</button></p>
<output id="n">0</output><button id="b">Count</button>
<p id="net">The network: not tried.</p>
<div style="height:1600px"></div><h2 id="end">The end of the page</h2><p><a href="#">Back to the top</a></p>
<script>
let n = 0;
document.getElementById('leave').onclick = () => { location.href = 'https://example.com/?left=1'; };
document.getElementById('b').onclick = () => { document.getElementById('n').textContent = ++n; };
fetch('https://example.com').then(() => 'reached (it must not be)', () => 'shut, as it should be')
  .then((t) => { document.getElementById('net').textContent = 'The network: ' + t + '.'; });
</script></body></html>`;

const WORDS: Record<string, string> = {
  'sync-speeds.html': PAGE,
  'plan.md': '# The plan\n\nA shared **Markdown** file, drawn as Markdown.\n\n- one\n- two\n\n```sh\nnpm test\n```\n',
  'sync-trace.log': Array.from(
    { length: 40 },
    (_, i) => `12:00:${String(i).padStart(2, '0')} peer 4f2a sent block ${i}`,
  ).join('\n'),
};

const read = async (item: DocumentViewerItem): Promise<DocumentText> => ({ text: WORDS[item.name] ?? '', cut: false });

function Demo({ names, pages }: { names: string[]; pages?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <View className="items-start gap-2 p-4">
      {names.map((name) => (
        <Button key={name} size="sm" variant="secondary" label={`Open ${name}`} onPress={() => setOpen(name)} />
      ))}
      <DocumentViewer
        open={open !== null}
        item={open ? { name: open, size: (WORDS[open] ?? '').length } : null}
        onClose={() => setOpen(null)}
        onSave={(item) => alert(`save ${item.name}`)}
        onLinkPress={(url) => alert(`open ${url}`)}
        read={read}
        pages={pages}
      />
    </View>
  );
}

const meta: Meta<typeof Demo> = {
  title: 'DocumentViewer',
  tags: ['use/files/browsing', 'use/conversation/chat', 'project/rkeychat'],
  component: Demo,
  parameters: { layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj<typeof Demo>;

export const Playground: Story = { args: { names: ['sync-speeds.html', 'plan.md', 'sync-trace.log', 'archive.zip'] } };
/** A shared web page opens as the page it is, to press; "Code" shows what it is written in. It cannot reach the network. */
export const WebPage: Story = { args: { names: ['sync-speeds.html'] } };
/** An app that will not run shared pages shows them as their code. */
export const WebPageAsCodeOnly: Story = { args: { names: ['sync-speeds.html'], pages: false } };
export const MarkdownAndText: Story = { args: { names: ['plan.md', 'sync-trace.log'] } };
