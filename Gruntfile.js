module.exports = function(grunt) {

  // Project configuration.
    grunt.initConfig({  
        less: {
            development: {
                options: {
                    paths: ["src/styles"] // Corrigido para "paths" e diretório
                },
                files: {
                    "dev/styles/main.css": "main.less" // Corrigido o caminho do arquivo de saída
                }
            },
            production: {
                options: {
                    paths: ["src/styles/main.less"], // Corrigido para "paths" e diretório
                    cleanCss: true
                },
                files: {
                    "dist/styles/main.min.css": "src/styles/main.less"
                }
            }
        },
        uglify: {
            development: {
                options: {
                    mangle: false,
                    beautify: true
                },
                files: {
                    'dev/scripts/main.js': ['src/scripts/main.js']
                }
            },
            production: {
                options: {
                    mangle: true
                },
                files: {
                    'dist/scripts/main.min.js': ['src/scripts/main.js']
                }
            }
        },
        copy: {
            dev: {
                files: [
                    {
                        src: 'src/index.html',
                        dest: 'dev/index.html'
                    }
                ]
            }
        },
        replace: {
            dev: {
                src: ['src/index.html'],
                dest: 'dev/index.html',
                replacements: [{
                    from: /<link rel="stylesheet" href=".*">/,
                    to: '<link rel="stylesheet" href="styles/main.css">'
                }]
            },
            prod: {
                src: ['src/index.html'],
                dest: 'dist/index.html',
                replacements: [{
                    from: /<link rel="stylesheet" href=".*">/,
                    to: '<link rel="stylesheet" href="styles/main.min.css">'
                }]
            }
        }
    });

        // Load the plugins

        grunt.loadNpmTasks('grunt-contrib-less');
        grunt.loadNpmTasks('grunt-contrib-uglify');
        grunt.loadNpmTasks('grunt-contrib-copy');
        grunt.loadNpmTasks('grunt-text-replace');

        grunt.registerTask('dev', ['less:development', 'uglify:development', 'replace:dev']);
        grunt.registerTask('prod', ['less:production', 'uglify:production', 'replace:prod']);
        grunt.registerTask('default', ['dev']);
}
