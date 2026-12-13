const MiniCssExtract = require('mini-css-extract-plugin');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {

    mode: 'development',
    output: {
        filename: 'main.js',
        clean: true
    },

    module: {
        rules: [
            {
                test: /\.html$/,
                loader: 'html-loader',
                options:
                    {
                       sources: false,
                    },
            },
            {
                test: /\.css$/,
                exclude: /styles.css$/,
                use: [ 'style-loader', 'css-loader']
            },
            {
                test: /styles.css$/,
                use: [ MiniCssExtract.loader, 'css-loader' ]
            },
            {
                test: /\.png|jpg|gif$/,
                loader: "file-loader"
            }
               ]
    },
    plugins: [
        new MiniCssExtract({
            filename: 'nuevo-estilo.css'
        }),
        new CopyPlugin({
             patterns: [
                { from: 'src/index.html', to: 'index.html' },
                 { from: 'src/assets', to: 'assets/'  }
             ]
        })
    ]

}