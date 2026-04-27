import { createRoot } from 'react-dom/client'
import Route from "./Routes/Route.jsx";
import { RouterProvider } from "react-router/dom";
import { Provider } from "react-redux";
import store from './Store'


createRoot(document.getElementById('root')).render(
      <Provider store={store}>
          <RouterProvider router={Route} />
      </Provider>,
)
