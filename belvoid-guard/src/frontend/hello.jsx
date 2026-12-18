// Diagnostic panel: the smallest possible UI Kit app (no bridge, no resolver, no state).
// If this renders and "Belvoid Privacy Status" does not, the problem is in the main panel's
// bundle. If neither renders, Jira cannot load Forge UI on this browser or network.
import React from 'react';
import ForgeReconciler, { Text } from '@forge/react';

ForgeReconciler.render(<Text>Belvoid Guard UI test: if you can read this, Forge UI loads.</Text>);
