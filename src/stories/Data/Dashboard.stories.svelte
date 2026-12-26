<!--
  Dashboard.stories.svelte

  Stories for the Dashboard component.
  Dashboard is a flex-row layout container designed to hold BigNumber stat cards
  side by side. It wraps on small screens so cards stack vertically on mobile.

  Props:
  - children: BigNumber (or other) components passed between opening/closing tags
-->
<script module>
  import { defineMeta } from '@storybook/sveltekit';
  import Dashboard from '$lib/components/Data/Dashboard.svelte';
  import BigNumber from '$lib/components/Data/BigNumber.svelte';

  const { Story } = defineMeta({
    title: 'Data/Dashboard',
    component: Dashboard,
    tags: ['autodocs'],
    parameters: {
      layout: 'padded',
    },
  });
</script>

<!-- Default: three BigNumber cards in a row -->
<Story
  name="Default"
  parameters={{
    docs: {
      source: {
        code: `<Dashboard>
  <BigNumber number="2006" label="Year Founded" />
  <BigNumber number="1,300" label="Alumni" />
  <BigNumber number="50%" label="Attend tuition free" footnote="As of Aug. 2025" />
</Dashboard>`,
      },
    },
  }}
>
  <Dashboard>
    <BigNumber number="2006" label="Year Founded" />
    <BigNumber number="1,300" label="Alumni" />
    <BigNumber
      number="50%"
      label="Attend tuition free"
      footnote="As of Aug. 2025"
    />
  </Dashboard>
</Story>

<!-- Two Stats: two-card layout -->
<Story
  name="Two Stats"
  parameters={{
    docs: {
      source: {
        code: `<Dashboard>
  <BigNumber number="2006" label="Year Founded" />
  <BigNumber number="1,300" label="Alumni" />
</Dashboard>`,
      },
    },
  }}
>
  <Dashboard>
    <BigNumber number="2006" label="Year Founded" />
    <BigNumber number="1,300" label="Alumni" />
  </Dashboard>
</Story>

<!-- Three Stats: three-card layout -->
<Story
  name="Three Stats"
  parameters={{
    docs: {
      source: {
        code: `<Dashboard>
  <BigNumber number="2006" label="Year Founded" />
  <BigNumber number="3" label="Media Centers" />
  <BigNumber number="50%" label="Attend tuition free" />
</Dashboard>`,
      },
    },
  }}
>
  <Dashboard>
    <BigNumber number="2006" label="Year Founded" />
    <BigNumber number="3" label="Media Centers" />
    <BigNumber number="50%" label="Attend tuition free" />
  </Dashboard>
</Story>

<!-- With Footnotes: stat cards with source attribution -->
<Story
  name="With Footnotes"
  parameters={{
    docs: {
      source: {
        code: `<Dashboard>
  <BigNumber
    number="2006"
    label="Year Founded"
    footnote="Born during the digital revolution"
  />
  <BigNumber
    number="1,300"
    label="Alumni"
    footnote="And growing every year"
  />
  <BigNumber
    number="50%"
    label="Attend tuition free"
    footnote="As of Aug. 2025"
  />
</Dashboard>`,
      },
    },
  }}
>
  <Dashboard>
    <BigNumber
      number="2006"
      label="Year Founded"
      footnote="Born during the digital revolution"
    />
    <BigNumber
      number="1,300"
      label="Alumni"
      footnote="And growing every year"
    />
    <BigNumber
      number="50%"
      label="Attend tuition free"
      footnote="As of Aug. 2025"
    />
  </Dashboard>
</Story>
