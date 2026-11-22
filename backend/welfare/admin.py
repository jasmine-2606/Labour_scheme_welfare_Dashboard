from django.contrib import admin
from .models import Scheme, SubScheme, WorkerSchemeRecord


admin.site.register(Scheme)
admin.site.register(SubScheme)
admin.site.register(WorkerSchemeRecord)