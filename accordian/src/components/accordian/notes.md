Render / state flow (what happens on user actions)

On initial render: selected = null, enableMultiSelection = false, multiple = []. Nothing open.

Click the first item (single mode):

handleSingleSelection(id) runs → setSelected(id). Component re-renders and that item’s content shows.

Toggle multi-selection via the button:

enableMultiSelection flips. (Currently you don't clear selected or multiple when switching modes — so previously open items remain tracked privately.)

Click items in multi-mode:

handleMultiSelection(id) either pushes the id into multiple or removes it. Re-render shows multiple items open.