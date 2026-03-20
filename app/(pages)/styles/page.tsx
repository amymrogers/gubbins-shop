export default function StyleGuide() {
  return (
    <main>
      <section>
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <h5>Heading 5</h5>
        <h6>Heading 6</h6>
      </section>

      <section>
        <p>This is a regular paragraph with some <strong>bold text</strong>, some <em>italic text</em>, and a <a href="#">link</a>. It also has <code>inline code</code> and <small>small text</small>.</p>
        <p>A second paragraph to show spacing between blocks. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <blockquote>This is a blockquote. It might contain a meaningful quote or a callout.</blockquote>
      </section>

      <section>
        <h2>Unordered List</h2>
        <ul>
          <li>First item</li>
          <li>Second item</li>
          <li>Third item with a <a href="#">link</a></li>
        </ul>

        <h2>Ordered List</h2>
        <ol>
          <li>First item</li>
          <li>Second item</li>
          <li>Third item</li>
        </ol>
      </section>

      <section>
        <h2>Form Elements</h2>
        <form>
          <label htmlFor="text">Text Input</label>
          <input id="text" type="text" placeholder="Placeholder text" />

          <label htmlFor="select">Select</label>
          <select id="select">
            <option>Option 1</option>
            <option>Option 2</option>
            <option>Option 3</option>
          </select>

          <label htmlFor="textarea">Textarea</label>
          <textarea id="textarea" rows={3} placeholder="Placeholder text" />

          <fieldset>
            <legend>Checkbox Group</legend>
            <label><input type="checkbox" /> Option A</label>
            <label><input type="checkbox" /> Option B</label>
          </fieldset>

          <fieldset>
            <legend>Radio Group</legend>
            <label><input type="radio" name="radio" /> Option A</label>
            <label><input type="radio" name="radio" /> Option B</label>
          </fieldset>

          <button type="button">Button</button>
        </form>
      </section>

      <section>
        <h2>Preformatted & Code</h2>
        <pre><code>{`function hello() {
  console.log("Hello, world!")
}`}</code></pre>
      </section>

      <section>
        <h2>Table</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Product A</td>
              <td>£10.00</td>
              <td>24</td>
            </tr>
            <tr>
              <td>Product B</td>
              <td>£20.00</td>
              <td>30</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Miscellaneous</h2>
        <hr />
        <details>
          <summary>Expandable details</summary>
          <p>Hidden content revealed on click.</p>
        </details>
        <mark>Highlighted text</mark>
        <p><abbr title="Cascading Style Sheets">CSS</abbr> is great.</p>
        <p><del>Deleted text</del> and <ins>inserted text</ins>.</p>
        <p>Keyboard input: <kbd>Ctrl</kbd> + <kbd>C</kbd></p>
      </section>
    </main>
  )
}
