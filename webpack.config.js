const HtmlWebPackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

const deps = require("./package.json").dependencies;
module.exports = {
  output: {
    publicPath: "http://localhost:8080/",
  },

  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
  },

  devServer: {
    port: 8080,
    historyApiFallback: true,
  },

  module: {
    rules: [
      {
        test: /\.m?js/,
        type: "javascript/auto",
        resolve: {
          fullySpecified: false,
        },
      },
      {
        test: /\.(css|s[ac]ss)$/i,
        use: [
          "style-loader", "css-loader", "postcss-loader"],
      },
      {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
   
      {
        test: /\.(jpe?g|png|gif|svg)$/i, 
        loader: 'file-loader',
        options: {
          name: '/src/[name].[ext]'
        }
    }

      
    ],
  },

  plugins: [
    new ModuleFederationPlugin({
      name: "host",
      filename: "remoteEntry.js",
      remotes: {
        //remotePolitica: "remote_politica@http://localhost:3000/remoteEntry.js",
        remoteTecnologia: "remote_tecnologia@https://remote-tecnologia.onrender.com/remoteEntry.js",
        remoteEconomia: "remote_economia@https://microfrontend-react-remote-sqrq.onrender.com/remoteEntry.js",
        remoteDeportes: "remote_deporte@https://fakenew-3omn.onrender.com/remoteEntry.js",
        //remoteCultura: "remote_cultura@https://micro3.onrender.com/remoteEntry.js", //Debe decir "remote_cultura" no "remote_politica" en el remote
        remoteCiencia: "remote_ciencia@https://deploy-repo-science-1.onrender.com/remoteEntry.js",
        remoteSalud: "remote_salud@https://microfrontend-componente-salud.onrender.com/remoteEntry.js",
        // remoteViajes: "remote_viajes@https://micomponente.onrender.com/remoteEntry.js", //Debe decir "remote_viajes" no "remote_politica" en el remote
        remoteEntretenimiento: "remote_entretenimiento@https://repo-fake-news.onrender.com/remoteEntry.js",
        //remoteFarandula: "remote_farandula@https://ejemplotaw.onrender.com/remoteEntry.js" //Debe decir "remote_farandula" no "remote_politica" en el remote
      },
      exposes: {},
      shared: {
        ...deps,
        react: {
          singleton: true,
          requiredVersion: deps.react,
        },
        "react-dom": {
          singleton: true,
          requiredVersion: deps["react-dom"],
        },
      },
    }),
    new HtmlWebPackPlugin({
      template: "./src/index.html",
    }),
  ],
};
